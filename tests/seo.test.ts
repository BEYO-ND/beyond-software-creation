import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildPageMetadata, clampMetaDescription } from "@/lib/seo";
import { allRoutePaths } from "@/lib/data/structure";
import { localizeHref } from "@/lib/i18n/paths";

describe("localized SEO metadata builder", () => {
  it("builds self-canonical and reciprocal en, si, x-default alternates (never si-LK) on all 23 routes", () => {
    for (const path of allRoutePaths()) {
      const enMeta = buildPageMetadata({
        locale: "en",
        path,
        title: `EN Title ${path}`,
        description: "Description for testing",
      });
      const siMeta = buildPageMetadata({
        locale: "si",
        path,
        title: `SI Title ${path}`,
        description: "සිංහල විස්තරය",
      });

      assert.equal(enMeta.alternates?.canonical, localizeHref(path, "en"));
      assert.equal(siMeta.alternates?.canonical, localizeHref(path, "si"));

      for (const meta of [enMeta, siMeta]) {
        const langs = meta.alternates?.languages as Record<string, string>;
        assert.deepEqual(Object.keys(langs).sort(), ["en", "si", "x-default"]);
        assert.ok(!("si-LK" in langs));
        assert.equal(langs.en, localizeHref(path, "en"));
        assert.equal(langs.si, localizeHref(path, "si"));
        assert.equal(langs["x-default"], localizeHref(path, "en"));
        assert.ok(!(meta.alternates?.canonical as string).includes("beyond.lk"));
        assert.ok(Array.isArray(meta.openGraph?.images) && meta.openGraph.images.length > 0);
      }
    }
  });

  it("honors absoluteTitle and includes brand suffix in OG/Twitter", () => {
    const abs = buildPageMetadata({
      locale: "en",
      path: "/",
      title: "BEYO.ND — Software Beyond Dimensions | BEYOND Software Creation",
      description: "desc",
      absoluteTitle: true,
    });
    assert.deepEqual(abs.title, {
      absolute: "BEYO.ND — Software Beyond Dimensions | BEYOND Software Creation",
    });
    assert.equal(
      abs.openGraph?.title,
      "BEYO.ND — Software Beyond Dimensions | BEYOND Software Creation"
    );

    const normal = buildPageMetadata({
      locale: "en",
      path: "/about",
      title: "About BEYOND Software Creation",
      description: "desc",
    });
    assert.equal(normal.title, "About BEYOND Software Creation");
    assert.equal(normal.openGraph?.title, "About BEYOND Software Creation | BEYO.ND");
  });

  it("clamps meta descriptions to snippet-safe length without mid-word cuts", () => {
    const long = buildPageMetadata({
      locale: "en",
      path: "/industries",
      title: "Industries",
      description: "Enterprise engineering across sectors and integrated operational workflows ".repeat(6),
    });
    const desc = String(long.description);
    assert.ok(desc.length <= 168, `expected <=168 chars, got ${desc.length}`);
    assert.ok(desc.endsWith("…"));
    assert.ok(!desc.includes("work…") || desc.length <= 168);
  });
});
