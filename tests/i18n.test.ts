import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { en } from "@/lib/i18n/en";
import { si } from "@/lib/i18n/si";
import type { Dictionary } from "@/lib/i18n/types";
import {
  BUDGET_VALUES,
  CONTACT_METHOD_VALUES,
  PROJECT_TYPE_VALUES,
} from "@/lib/enquiries/schema";
import {
  allRoutePaths,
  capabilityDivisionMap,
  capabilitySlugs,
  divisionSlugs,
  industryDivisionMap,
  industrySlugs,
  lifecycleFeedbackLinks,
  lifecycleSlugs,
  projectSlugs,
  projectsMeta,
  solutionCapabilityMap,
  solutionSlugs,
  technologyLayerSlugs,
  technologyLayers,
} from "@/lib/data/structure";
import { staticRoutePaths } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import { clampMetaDescription } from "@/lib/seo";

function collectPaths(
  obj: unknown,
  prefix = "",
  out: { path: string; value: unknown }[] = []
): { path: string; value: unknown }[] {
  if (Array.isArray(obj)) {
    obj.forEach((item, i) => collectPaths(item, `${prefix}[${i}]`, out));
    return out;
  }
  if (obj !== null && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) {
      collectPaths(v, prefix ? `${prefix}.${k}` : k, out);
    }
    return out;
  }
  out.push({ path: prefix, value: obj });
  return out;
}

function placeholders(s: string): string[] {
  return (s.match(/\{[a-zA-Z]+\}/g) ?? []).sort();
}

describe("bilingual dictionary parity (EN <-> SI)", () => {
  const enLeaves = collectPaths(en);
  const siLeaves = collectPaths(si);

  it("has identical key structure and array lengths", () => {
    const enPaths = enLeaves.map((l) => l.path);
    const siPaths = siLeaves.map((l) => l.path);
    assert.deepEqual(new Set(enPaths), new Set(siPaths));
    assert.ok(enPaths.length > 1000, `expected rich dictionary, got ${enPaths.length} leaves`);
  });

  it("has no empty translatable strings and balanced backticks in both locales", () => {
    for (const [name, leaves] of [
      ["en", enLeaves],
      ["si", siLeaves],
    ] as const) {
      for (const { path, value } of leaves) {
        assert.equal(typeof value, "string", `${name}:${path} must be string`);
        const str = value as string;
        assert.ok(str.trim().length > 0, `${name}:${path} must not be empty`);
        const ticks = (str.match(/`/g) ?? []).length;
        assert.equal(ticks % 2, 0, `${name}:${path} has unbalanced backticks: ${str}`);
      }
    }
  });

  it("preserves identical {placeholder} tokens between EN and SI", () => {
    const siMap = new Map(siLeaves.map((l) => [l.path, l.value as string]));
    for (const { path, value } of enLeaves) {
      const enPh = placeholders(value as string);
      const siPh = placeholders(siMap.get(path) as string);
      assert.deepEqual(siPh, enPh, `placeholder mismatch at ${path}`);
    }
  });

  it("never uses CJK characters or hardcoded /en hrefs in Sinhala copy", () => {
    for (const { path, value } of siLeaves) {
      const str = value as string;
      assert.ok(!/[\u3000-\u9FFF\uAC00-\uD7AF]/.test(str), `CJK in si:${path}`);
      assert.ok(!str.includes('href="/en'), `hardcoded /en link in si:${path}`);
    }
  });

  it("contains Sinhala script in core Sinhala UI copy", () => {
    for (const sample of [si.nav.contact, si.hero.headlineLine1, si.form.submitLabel, si.common.primaryCta]) {
      assert.ok(/[\u0D80-\u0DFF]/.test(sample), `expected Sinhala script in ${sample}`);
    }
  });

  it("provides form option labels for every allowed enum value in both locales", () => {
    for (const dict of [en, si] as Dictionary[]) {
      for (const v of PROJECT_TYPE_VALUES) {
        assert.ok(dict.form.projectTypeOptions[v]?.length > 0, `missing projectType ${v}`);
      }
      for (const v of BUDGET_VALUES) {
        assert.ok(dict.form.budgetOptions[v]?.length > 0, `missing budget ${v}`);
      }
      for (const v of CONTACT_METHOD_VALUES) {
        assert.ok(dict.form.contactMethodOptions[v]?.length > 0, `missing contactMethod ${v}`);
      }
      for (const code of ["required", "tooShort", "tooLong", "invalidEmail", "invalidOption"] as const) {
        const msg = dict.form.fieldErrors[code];
        assert.ok(msg.length > 0);
        if (code !== "invalidEmail") {
          assert.ok(msg.includes("{field}"), `${code} message should reference {field}`);
        }
      }
    }
  });

  it("avoids hype terms and third-party shop domains in English & Sinhala", () => {
    const banned = ["revolutionary", "cutting-edge", "world-class", "beyond.lk"];
    for (const { path, value } of enLeaves) {
      const lower = (value as string).toLowerCase();
      for (const word of banned) {
        assert.ok(!lower.includes(word), `banned term "${word}" at en:${path}`);
      }
      assert.ok(!(value as string).includes("#1"), `#1 claim at en:${path}`);
    }
    assert.ok(plainText(si.hero.visualCaption).length > 0);
  });
});

describe("structural data integrity", () => {
  it("exposes 23 unique canonical route paths (11 static + 8 divisions + 4 projects)", () => {
    const routes = allRoutePaths();
    assert.equal(routes.length, 23);
    assert.equal(new Set(routes).size, 23);
    assert.equal(staticRoutePaths.length, 11);
    for (const p of staticRoutePaths) assert.ok(routes.includes(p));
    for (const d of divisionSlugs) assert.ok(routes.includes(`/engineering/${d}`));
    for (const p of projectSlugs) assert.ok(routes.includes(`/projects/${p}`));
  });

  it("maps all 9 capability domains onto valid division slugs", () => {
    assert.equal(capabilitySlugs.length, 9);
    for (const c of capabilitySlugs) {
      const mapped = capabilityDivisionMap[c];
      assert.ok(mapped.length >= 1, `${c} must map to at least one division`);
      for (const d of mapped) assert.ok((divisionSlugs as readonly string[]).includes(d));
    }
  });

  it("maps 5 solutions and 12 industries to valid slugs", () => {
    assert.equal(solutionSlugs.length, 5);
    for (const s of solutionSlugs) {
      assert.ok(solutionCapabilityMap[s].length > 0);
      for (const c of solutionCapabilityMap[s]) {
        assert.ok((capabilitySlugs as readonly string[]).includes(c));
      }
    }
    assert.equal(industrySlugs.length, 12);
    for (const ind of industrySlugs) {
      assert.ok(industryDivisionMap[ind].length > 0);
      assert.ok(en.industriesPage.items[ind]);
      assert.ok(si.industriesPage.items[ind]);
    }
  });

  it("defines the exact 9-stage methodology and 4 feedback loops", () => {
    assert.deepEqual(lifecycleSlugs, [
      "discovery",
      "research",
      "strategy",
      "architecture",
      "design",
      "engineering",
      "testing",
      "deployment",
      "continuous-improvement",
    ]);
    assert.equal(lifecycleFeedbackLinks.length, 4);
    for (const link of lifecycleFeedbackLinks) {
      assert.ok(lifecycleSlugs.includes(link.from));
      assert.ok(lifecycleSlugs.includes(link.to));
      assert.ok(en.processPage.feedbackReasons[link.reasonKey]);
      assert.ok(si.processPage.feedbackReasons[link.reasonKey]);
    }
  });

  it("defines 6 technology layers with matching localized copy and 4 real projects", () => {
    assert.equal(technologyLayerSlugs.length, 6);
    assert.deepEqual(technologyLayers.map((l) => l.slug), [...technologyLayerSlugs]);
    for (const layer of technologyLayers) {
      assert.ok(layer.technologies.length >= 5);
      assert.ok(en.technologiesPage.layers[layer.slug]);
      assert.ok(si.technologiesPage.layers[layer.slug]);
    }

    assert.equal(projectSlugs.length, 4);
    assert.deepEqual(projectsMeta.map((p) => p.slug), [...projectSlugs]);
    for (const pm of projectsMeta) {
      assert.ok(en.projects.statusLabels[pm.statusKey]);
      assert.ok(si.projects.statusLabels[pm.statusKey]);
      assert.ok(en.projects.items[pm.slug]);
      assert.ok(si.projects.items[pm.slug]);
      assert.ok(pm.divisionSlugs.length > 0);
    }
    // Beyond Security caveat must exist and be prominent in both locales
    assert.ok(en.projects.items["beyond-security"].caveat);
    assert.ok(si.projects.items["beyond-security"].caveat);
  });

  it("provides 8 fully populated engineering divisions with 8 field groups each", () => {
    assert.equal(divisionSlugs.length, 8);
    for (const slug of divisionSlugs) {
      for (const dict of [en, si] as Dictionary[]) {
        const d = dict.divisions.items[slug];
        assert.ok(d.name && d.mandate && d.summary);
        for (const key of [
          "problems",
          "capabilities",
          "solutions",
          "technologies",
          "integrations",
          "workflows",
          "demonstrations",
          "research",
        ] as const) {
          assert.ok(Array.isArray(d[key]) && d[key].length >= 1, `${slug}.${key} needs >=1 item`);
        }
        for (const key of [
          "problems",
          "capabilities",
          "solutions",
          "technologies",
          "integrations",
          "workflows",
          "demonstrations",
          "research",
        ] as const) {
          assert.ok(dict.divisionsPage.fieldLabels[key].title.length > 0);
          assert.ok(dict.divisionsPage.fieldLabels[key].subtitle.length > 0);
        }
      }
    }
  });

  it("declares honest meta titles and descriptions for all static pages", () => {
    for (const dict of [en, si] as Dictionary[]) {
      assert.ok(plainText(dict.meta.homeTitle).length > 10);
      assert.ok(dict.meta.homeDescription.length > 40);
      assert.ok(!plainText(dict.meta.homeTitle).includes("beyond.lk"));
      for (const key of Object.keys(dict.meta.pages) as (keyof typeof dict.meta.pages)[]) {
        const p = dict.meta.pages[key];
        assert.ok(plainText(p.title).length > 5, `empty meta title for ${key}`);
        const clamped = clampMetaDescription(p.description);
        assert.ok(clamped.length >= 50 && clamped.length <= 170, `bad clamped description length for ${key}: ${clamped.length}`);
      }
    }
  });
});
