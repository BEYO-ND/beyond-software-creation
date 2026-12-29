import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { localizeHref, stripLocale, switchLocalePath } from "@/lib/i18n/paths";
import { isLocale } from "@/lib/i18n/config";
import { getSiteUrl } from "@/lib/config";

describe("locale URL helpers", () => {
  it("localizes root and nested routes for EN and SI without /en prefixes", () => {
    assert.equal(localizeHref("/", "en"), "/");
    assert.equal(localizeHref("/", "si"), "/si");
    assert.equal(localizeHref("/engineering", "en"), "/engineering");
    assert.equal(localizeHref("/engineering", "si"), "/si/engineering");
    assert.equal(localizeHref("/engineering/cloud-infrastructure", "si"), "/si/engineering/cloud-infrastructure");
    assert.equal(localizeHref("/en/engineering", "en"), "/engineering");
    assert.equal(localizeHref("/en/engineering", "si"), "/si/engineering");
    assert.equal(localizeHref("/si/projects", "en"), "/projects");
    assert.equal(localizeHref("/si", "si"), "/si");
  });

  it("preserves query strings and hash fragments on internal links", () => {
    assert.equal(localizeHref("/solutions?focus=erp#matrix", "si"), "/si/solutions?focus=erp#matrix");
    assert.equal(localizeHref("/engineering#divisions", "en"), "/engineering#divisions");
    assert.equal(switchLocalePath("/projects/beyonder?tab=arch#top", "si"), "/si/projects/beyonder?tab=arch#top");
    assert.equal(switchLocalePath("/si/process", "en"), "/process");
    assert.equal(switchLocalePath("/", "si"), "/si");
    assert.equal(switchLocalePath("/si", "en"), "/");
  });

  it("leaves external, protocol-relative, mailto, tel, hash-only and API URLs untouched", () => {
    const untouched = [
      "https://example.org/x",
      "http://localhost:3000",
      "//cdn.example.org/a.js",
      "mailto:hello@example.org",
      "tel:+94110000000",
      "#vision",
      "#main",
      "/api/enquiries",
      "",
    ];
    for (const u of untouched) {
      assert.equal(localizeHref(u, "si"), u, `expected untouched for ${u}`);
    }
  });

  it("strips locale prefixes accurately", () => {
    assert.deepEqual(stripLocale("/si/engineering?x=1"), { locale: "si", pathname: "/engineering" });
    assert.deepEqual(stripLocale("/si"), { locale: "si", pathname: "/" });
    assert.deepEqual(stripLocale("/en/about"), { locale: "en", pathname: "/about" });
    assert.deepEqual(stripLocale("/engineering"), { locale: "en", pathname: "/engineering" });
    assert.deepEqual(stripLocale(""), { locale: "en", pathname: "/" });
    assert.equal(isLocale("en"), true);
    assert.equal(isLocale("si"), true);
    assert.equal(isLocale("si-LK"), false);
    assert.equal(isLocale("fr"), false);
  });
});

describe("getSiteUrl configuration safety", () => {
  it("never returns beyond.lk or subdomains, non-http(s) or malformed URLs", () => {
    const fallback = "http://localhost:3000";
    for (const bad of [
      "https://beyond.lk",
      "https://www.beyond.lk",
      "https://shop.beyond.lk/path",
      "http://beyond.lk",
      "ftp://example.com",
      "javascript:alert(1)",
      "not a url",
      "",
      undefined,
    ]) {
      assert.equal(getSiteUrl(bad), fallback, `must reject ${String(bad)}`);
    }
  });

  it("accepts valid http/https origins and strips trailing slashes", () => {
    assert.equal(getSiteUrl("https://example.org/"), "https://example.org");
    assert.equal(getSiteUrl("https://example.org"), "https://example.org");
    assert.equal(getSiteUrl("http://localhost:3102/"), "http://localhost:3102");
    assert.equal(getSiteUrl("  https://sub.example.org:8443/app  "), "https://sub.example.org:8443/app");
  });
});
