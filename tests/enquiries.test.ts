import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateEnquiryPayload } from "@/lib/enquiries/validate";
import { deliverEnquiry, formatEnquiryText } from "@/lib/enquiries/deliver";
import {
  checkRateLimit,
  RATE_LIMIT_MAX,
  RATE_LIMIT_WINDOW_MS,
  resetRateLimiterForTests,
} from "@/lib/enquiries/rate-limit";
import {
  BUDGET_VALUES,
  CONTACT_METHOD_VALUES,
  PROJECT_TYPE_VALUES,
  type EnquiryPayload,
} from "@/lib/enquiries/schema";
import { POST } from "@/app/api/enquiries/route";

const VALID: EnquiryPayload = {
  name: "Nimal Perera",
  company: "Kandy Logistics Ltd",
  email: "nimal@example.org",
  projectType: "enterprise-software",
  description: "We need a multi-branch inventory and dispatch platform integrated with our accounting tools.",
  budget: "15k-50k",
  contactMethod: "email",
  website: "",
};

const ENV_KEYS = [
  "ENQUIRY_WEBHOOK_URL",
  "RESEND_API_KEY",
  "ENQUIRY_TO_EMAIL",
  "ENQUIRY_FROM_EMAIL",
];

let savedEnv: Record<string, string | undefined> = {};
let realFetch: typeof fetch;

beforeEach(() => {
  resetRateLimiterForTests();
  savedEnv = Object.fromEntries(ENV_KEYS.map((k) => [k, process.env[k]]));
  for (const k of ENV_KEYS) delete process.env[k];
  realFetch = globalThis.fetch;
});

afterEach(() => {
  for (const k of ENV_KEYS) {
    if (savedEnv[k] === undefined) delete process.env[k];
    else process.env[k] = savedEnv[k];
  }
  globalThis.fetch = realFetch;
});

function makeRequest(
  body: unknown,
  opts: { rawBody?: string; contentType?: string; ip?: string } = {}
): Request {
  return new Request("http://localhost:3000/api/enquiries", {
    method: "POST",
    headers: {
      "content-type": opts.contentType ?? "application/json",
      ...(opts.ip ? { "x-forwarded-for": opts.ip } : {}),
    },
    body: opts.rawBody !== undefined ? opts.rawBody : JSON.stringify(body),
  });
}

describe("validateEnquiryPayload", () => {
  it("requires all seven fields and rejects non-objects", () => {
    for (const bad of [{}, null, undefined, "hello", 42, []]) {
      const res = validateEnquiryPayload(bad);
      assert.equal(res.ok, false);
      if (!res.ok) {
        for (const key of [
          "name",
          "company",
          "email",
          "projectType",
          "description",
          "budget",
          "contactMethod",
        ] as const) {
          assert.equal(res.fieldErrors[key], "required", `expected required for ${key}`);
        }
      }
    }
  });

  it("enforces min/max lengths, email format and strict option allowlists", () => {
    const short = validateEnquiryPayload({ ...VALID, name: "A", company: "B", description: "too short" });
    assert.equal(short.ok, false);
    if (!short.ok) {
      assert.equal(short.fieldErrors.name, "tooShort");
      assert.equal(short.fieldErrors.company, "tooShort");
      assert.equal(short.fieldErrors.description, "tooShort");
    }

    const long = validateEnquiryPayload({
      ...VALID,
      name: "N".repeat(101),
      company: "C".repeat(161),
      description: "x".repeat(5001),
      email: `${"a".repeat(250)}@example.com`,
    });
    assert.equal(long.ok, false);
    if (!long.ok) {
      assert.equal(long.fieldErrors.name, "tooLong");
      assert.equal(long.fieldErrors.company, "tooLong");
      assert.equal(long.fieldErrors.description, "tooLong");
      assert.equal(long.fieldErrors.email, "tooLong");
    }

    for (const badEmail of ["plainaddress", "a@b", "a b@example.com", "@example.com", "a@@b.com"]) {
      const r = validateEnquiryPayload({ ...VALID, email: badEmail });
      assert.equal(r.ok, false);
      if (!r.ok) assert.equal(r.fieldErrors.email, "invalidEmail");
    }

    const badOpts = validateEnquiryPayload({
      ...VALID,
      projectType: "free-money",
      budget: "1m",
      contactMethod: "carrier-pigeon",
    });
    assert.equal(badOpts.ok, false);
    if (!badOpts.ok) {
      assert.equal(badOpts.fieldErrors.projectType, "invalidOption");
      assert.equal(badOpts.fieldErrors.budget, "invalidOption");
      assert.equal(badOpts.fieldErrors.contactMethod, "invalidOption");
    }
  });

  it("detects honeypot separately from field validation", () => {
    const res = validateEnquiryPayload({ ...VALID, website: "http://spam.example" });
    assert.deepEqual(res, { ok: false, fieldErrors: {}, honeypotTriggered: true });
  });

  it("trims strings and accepts every valid enum option", () => {
    for (const projectType of PROJECT_TYPE_VALUES) {
      for (const budget of BUDGET_VALUES) {
        for (const contactMethod of CONTACT_METHOD_VALUES) {
          const res = validateEnquiryPayload({
            ...VALID,
            name: "  Nimal Perera  ",
            projectType,
            budget,
            contactMethod,
          });
          assert.equal(res.ok, true);
          if (res.ok) {
            assert.equal(res.data.name, "Nimal Perera");
            assert.equal(res.data.website, undefined);
          }
        }
      }
    }
  });
});

describe("rate limiter", () => {
  it("allows 5 requests per window, blocks the 6th with Retry-After, then resets", () => {
    const t0 = 1_000_000;
    for (let i = 0; i < RATE_LIMIT_MAX; i++) {
      const r = checkRateLimit("ip-a", t0 + i * 10);
      assert.equal(r.allowed, true);
      assert.equal(r.remaining, RATE_LIMIT_MAX - i - 1);
    }
    const sixth = checkRateLimit("ip-a", t0 + 100);
    assert.equal(sixth.allowed, false);
    assert.ok(sixth.retryAfterSeconds > 0 && sixth.retryAfterSeconds <= 600);

    // Per-key isolation
    assert.equal(checkRateLimit("ip-b", t0 + 110).allowed, true);

    // After window expires, allowed again
    assert.equal(checkRateLimit("ip-a", t0 + RATE_LIMIT_WINDOW_MS + 1000).allowed, true);
  });
});

describe("deliverEnquiry", () => {
  it("returns unconfigured without any network call when no env vars are set", async () => {
    let called = 0;
    const mockFetch = (async () => {
      called++;
      return new Response("ok");
    }) as typeof fetch;
    const res = await deliverEnquiry(VALID, {}, mockFetch);
    assert.deepEqual(res, { ok: false, reason: "unconfigured" });
    assert.equal(called, 0);

    const keyOnly = await deliverEnquiry(VALID, { RESEND_API_KEY: "re_test_key" }, mockFetch);
    assert.deepEqual(keyOnly, { ok: false, reason: "unconfigured" });
    assert.equal(called, 0);
  });

  it("rejects invalid webhook URLs/protocols without calling fetch", async () => {
    let called = 0;
    const mockFetch = (async () => {
      called++;
      return new Response("ok");
    }) as typeof fetch;
    for (const url of ["ftp://example.com/hook", "not a url", "javascript:alert(1)"]) {
      const res = await deliverEnquiry(VALID, { ENQUIRY_WEBHOOK_URL: url }, mockFetch);
      assert.equal(res.ok, false);
      if (!res.ok) assert.equal(res.reason, "upstream_error");
    }
    assert.equal(called, 0);
  });

  it("sends enriched JSON to webhook and succeeds only on 2xx", async () => {
    const calls: { url: string; init?: RequestInit }[] = [];
    const mockOk = (async (url: string | URL | Request, init?: RequestInit) => {
      calls.push({ url: String(url), init });
      return new Response("ok", { status: 200 });
    }) as typeof fetch;

    const ok = await deliverEnquiry(VALID, { ENQUIRY_WEBHOOK_URL: "https://hooks.example.org/enquiry" }, mockOk);
    assert.deepEqual(ok, { ok: true, provider: "webhook" });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://hooks.example.org/enquiry");
    const payload = JSON.parse(String(calls[0].init?.body));
    assert.equal(payload.source, "beyond-website");
    assert.equal(payload.email, VALID.email);
    assert.ok(typeof payload.submittedAt === "string");
    assert.ok(String(payload.formattedText).includes(VALID.description));
    assert.ok(formatEnquiryText(VALID, "2026-01-01T00:00:00.000Z").includes(VALID.email));

    const mock500 = (async () => new Response("boom", { status: 500 })) as typeof fetch;
    const fail500 = await deliverEnquiry(VALID, { ENQUIRY_WEBHOOK_URL: "https://hooks.example.org/enquiry" }, mock500);
    assert.deepEqual(fail500, { ok: false, reason: "upstream_error", detail: "webhook_http_500" });

    const mockThrow = (async () => {
      throw new TypeError("network down");
    }) as unknown as typeof fetch;
    const failNet = await deliverEnquiry(VALID, { ENQUIRY_WEBHOOK_URL: "https://hooks.example.org/enquiry" }, mockThrow);
    assert.equal(failNet.ok, false);
    if (!failNet.ok) assert.equal(failNet.reason, "upstream_error");
  });

  it("delivers via Resend with Bearer token, reply_to and recipient list, failing honestly on non-2xx", async () => {
    const calls: { url: string; init?: RequestInit }[] = [];
    const mockOk = (async (url: string | URL | Request, init?: RequestInit) => {
      calls.push({ url: String(url), init });
      return new Response(JSON.stringify({ id: "abc" }), { status: 200 });
    }) as typeof fetch;

    const env = { RESEND_API_KEY: "re_secret_key", ENQUIRY_TO_EMAIL: "owner@example.org" };
    const ok = await deliverEnquiry(VALID, env, mockOk);
    assert.deepEqual(ok, { ok: true, provider: "resend" });
    assert.equal(calls[0].url, "https://api.resend.com/emails");
    const headers = calls[0].init?.headers as Record<string, string>;
    assert.equal(headers.Authorization, "Bearer re_secret_key");
    const body = JSON.parse(String(calls[0].init?.body));
    assert.deepEqual(body.to, ["owner@example.org"]);
    assert.equal(body.reply_to, VALID.email);
    assert.ok(body.text.includes(VALID.company));

    const mock400 = (async () => new Response("bad", { status: 400 })) as typeof fetch;
    const bad = await deliverEnquiry(VALID, env, mock400);
    assert.deepEqual(bad, { ok: false, reason: "upstream_error", detail: "resend_http_400" });
  });
});

describe("POST /api/enquiries route contract (never false success)", () => {
  it("returns 415 for non-JSON content types with Cache-Control: no-store", async () => {
    const res = await POST(makeRequest("a=1", { contentType: "application/x-www-form-urlencoded" }));
    assert.equal(res.status, 415);
    assert.equal(res.headers.get("cache-control"), "no-store");
    const json = await res.json();
    assert.equal(json.code, "UNSUPPORTED_MEDIA_TYPE");
  });

  it("returns 400 INVALID_JSON for malformed JSON bodies", async () => {
    const res = await POST(makeRequest(null, { rawBody: "{not valid json" }));
    assert.equal(res.status, 400);
    assert.equal((await res.json()).code, "INVALID_JSON");
  });

  it("returns 400 for honeypot and schema-invalid submissions without touching delivery or rate limits", async () => {
    let fetchCalls = 0;
    globalThis.fetch = (async () => {
      fetchCalls++;
      return new Response("ok");
    }) as typeof fetch;

    const honeypot = await POST(makeRequest({ ...VALID, website: "spam-bot" }, { ip: "10.0.0.1" }));
    assert.equal(honeypot.status, 400);
    assert.deepEqual((await honeypot.json()).fieldErrors, {});

    const invalid = await POST(makeRequest({ ...VALID, email: "not-an-email" }, { ip: "10.0.0.1" }));
    assert.equal(invalid.status, 400);
    const body = await invalid.json();
    assert.equal(body.code, "VALIDATION_FAILED");
    assert.equal(body.fieldErrors.email, "invalidEmail");
    assert.equal(fetchCalls, 0);

    // 20 invalid submissions from the same IP must NOT exhaust the rate limiter
    for (let i = 0; i < 20; i++) {
      const r = await POST(makeRequest({}, { ip: "10.0.0.1" }));
      assert.equal(r.status, 400);
    }
    assert.equal(checkRateLimit("10.0.0.1").remaining, RATE_LIMIT_MAX - 1);
  });

  it("returns honest 503 ENQUIRY_DELIVERY_UNCONFIGURED when delivery is not configured, then 429 after 5 valid attempts", async () => {
    for (let i = 1; i <= 5; i++) {
      const res = await POST(makeRequest(VALID, { ip: "203.0.113.50" }));
      assert.equal(res.status, 503, `attempt ${i} must be real 503, not 200 or 429`);
      assert.equal(res.headers.get("cache-control"), "no-store");
      const body = await res.json();
      assert.equal(body.ok, false);
      assert.equal(body.code, "ENQUIRY_DELIVERY_UNCONFIGURED");
    }
    const sixth = await POST(makeRequest(VALID, { ip: "203.0.113.50" }));
    assert.equal(sixth.status, 429);
    assert.ok(Number(sixth.headers.get("retry-after")) > 0);
    assert.equal((await sixth.json()).code, "RATE_LIMITED");
  });

  it("returns 200 ENQUIRY_SENT only when upstream delivery returns a 2xx response", async () => {
    process.env.ENQUIRY_WEBHOOK_URL = "https://hooks.example.org/real";
    let upstreamCalls = 0;
    globalThis.fetch = (async () => {
      upstreamCalls++;
      return new Response(JSON.stringify({ delivered: true }), { status: 200 });
    }) as typeof fetch;

    const ok = await POST(makeRequest(VALID, { ip: "198.51.100.7" }));
    assert.equal(ok.status, 200);
    assert.deepEqual(await ok.json(), { ok: true, code: "ENQUIRY_SENT" });
    assert.equal(upstreamCalls, 1);
  });

  it("returns 502 ENQUIRY_DELIVERY_FAILED when upstream webhook rejects or throws", async () => {
    process.env.ENQUIRY_WEBHOOK_URL = "https://hooks.example.org/failing";
    globalThis.fetch = (async () => new Response("internal error", { status: 502 })) as typeof fetch;
    const bad = await POST(makeRequest(VALID, { ip: "198.51.100.8" }));
    assert.equal(bad.status, 502);
    assert.equal((await bad.json()).code, "ENQUIRY_DELIVERY_FAILED");

    globalThis.fetch = (async () => {
      throw new Error("ECONNREFUSED");
    }) as typeof fetch;
    const err = await POST(makeRequest(VALID, { ip: "198.51.100.9" }));
    assert.equal(err.status, 502);
    assert.equal((await err.json()).code, "ENQUIRY_DELIVERY_FAILED");
  });
});
