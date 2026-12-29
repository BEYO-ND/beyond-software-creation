import { deliverEnquiry } from "@/lib/enquiries/deliver";
import { checkRateLimit, clientIpFromHeaders } from "@/lib/enquiries/rate-limit";
import type { EnquiryApiResponse } from "@/lib/enquiries/schema";
import { validateEnquiryPayload } from "@/lib/enquiries/validate";

export const runtime = "nodejs";

function jsonResponse(
  body: EnquiryApiResponse,
  status: number,
  extraHeaders: Record<string, string> = {}
): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ ok: false, code: "UNSUPPORTED_MEDIA_TYPE" }, 415);
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return jsonResponse({ ok: false, code: "INVALID_JSON" }, 400);
  }

  // Validate schema + honeypot before rate limiting so obvious bots get a cheap 400.
  const validation = validateEnquiryPayload(raw);
  if (!validation.ok) {
    if (validation.honeypotTriggered) {
      return jsonResponse({ ok: false, code: "VALIDATION_FAILED", fieldErrors: {} }, 400);
    }
    return jsonResponse(
      { ok: false, code: "VALIDATION_FAILED", fieldErrors: validation.fieldErrors },
      400
    );
  }

  const ip = clientIpFromHeaders(request.headers);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return jsonResponse(
      {
        ok: false,
        code: "RATE_LIMITED",
        retryAfterSeconds: limit.retryAfterSeconds,
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) }
    );
  }

  const delivery = await deliverEnquiry(validation.data);
  if (delivery.ok) {
    return jsonResponse({ ok: true, code: "ENQUIRY_SENT" }, 200);
  }

  if (delivery.reason === "unconfigured") {
    return jsonResponse(
      { ok: false, code: "ENQUIRY_DELIVERY_UNCONFIGURED" },
      503
    );
  }

  console.error("[enquiries] Delivery failed:", delivery.detail);
  return jsonResponse({ ok: false, code: "ENQUIRY_DELIVERY_FAILED" }, 502);
}
