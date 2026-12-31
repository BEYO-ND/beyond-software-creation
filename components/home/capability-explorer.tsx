"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { RichText } from "@/components/rich-text";
import {
  capabilityDivisionMap,
  capabilitySlugs,
  divisionSlugs,
  type CapabilitySlug,
  type DivisionSlug,
} from "@/lib/data/structure";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

type CapabilityCopy = Dictionary["capabilitiesCopy"]["items"][CapabilitySlug];

export function CapabilityExplorer({
  locale,
  copy,
  capabilities,
  divisionNames,
}: {
  locale: Locale;
  copy: Dictionary["home"]["capabilities"];
  capabilities: Record<CapabilitySlug, CapabilityCopy>;
  divisionNames: Record<DivisionSlug, string>;
}) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = "cap-explorer";

  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % capabilitySlugs.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = (index - 1 + capabilitySlugs.length) % capabilitySlugs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = capabilitySlugs.length - 1;
    if (next !== null) {
      e.preventDefault();
      tabRefs.current[next]?.focus();
    }
  }

  const activeSlug = capabilitySlugs[active];
  const activeDivisions = capabilityDivisionMap[activeSlug];

  // SVG geometry: 9 domain nodes in outer ring, 8 division nodes in inner ring.
  const cx = 300;
  const cy = 300;
  const domainNodes = capabilitySlugs.map((slug, i) => {
    const angle = (i / 9) * Math.PI * 2 - Math.PI / 2;
    return {
      slug,
      x: cx + Math.cos(angle) * 250,
      y: cy + Math.sin(angle) * 250,
      angle,
    };
  });
  const divisionNodes = divisionSlugs.map((slug, i) => {
    const angle = (i / 8) * Math.PI * 2 - Math.PI / 2 + Math.PI / 8;
    return {
      slug,
      x: cx + Math.cos(angle) * 132,
      y: cy + Math.sin(angle) * 132,
    };
  });

  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Domain selector — WAI-ARIA manual activation tablist */}
        <div className="lg:col-span-4">
          <p id={`${baseId}-label`} className="eyebrow mb-4">
            {copy.domainsLabel}
          </p>
          <p className="mb-4 text-xs text-ink-faint">{copy.interactionHint}</p>
          <div
            role="tablist"
            aria-labelledby={`${baseId}-label`}
            aria-orientation="vertical"
            className="border-t border-hairline"
          >
            {capabilitySlugs.map((slug, i) => {
              const selected = i === active;
              return (
                <button
                  key={slug}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${i}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={`group flex min-h-14 w-full items-center justify-between border-b border-hairline px-3 py-3 text-left text-base transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset ${
                    selected
                      ? "border-l-2 border-l-accent bg-elevated pl-3 font-semibold text-accent"
                      : "border-l-2 border-l-transparent font-normal text-ink hover:border-l-accent/60 hover:bg-raised hover:pl-3"
                  }`}
                >
                  <span>{plainText(capabilities[slug].shortLabel)}</span>
                  <span aria-hidden="true" className="font-mono text-xs text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Network map + inspector */}
        <div className="lg:col-span-8">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <svg
                viewBox="0 0 600 600"
                className="mx-auto block h-auto w-full max-w-[360px]"
                aria-hidden="true"
              >
                <circle cx={cx} cy={cy} r="250" fill="none" stroke="rgba(180,192,206,0.16)" strokeDasharray="3 6" />
                <circle cx={cx} cy={cy} r="132" fill="none" stroke="rgba(180,192,206,0.16)" />
                <circle cx={cx} cy={cy} r="36" fill="none" stroke="rgba(95,230,217,0.4)" />

                {/* Links for active capability */}
                {activeDivisions.map((dSlug) => {
                  const dn = divisionNodes.find((d) => d.slug === dSlug)!;
                  const dom = domainNodes[active];
                  return (
                    <g key={dSlug}>
                      <line
                        x1={dom.x}
                        y1={dom.y}
                        x2={dn.x}
                        y2={dn.y}
                        stroke="#5fe6d9"
                        strokeWidth="2"
                      />
                      <line
                        x1={dn.x}
                        y1={dn.y}
                        x2={cx}
                        y2={cy}
                        stroke="rgba(95,230,217,0.45)"
                        strokeDasharray="3 4"
                      />
                    </g>
                  );
                })}

                {divisionNodes.map((d) => {
                  const highlighted = activeDivisions.includes(d.slug);
                  return (
                    <g key={d.slug}>
                      <circle
                        cx={d.x}
                        cy={d.y}
                        r={highlighted ? 13 : 7}
                        fill={highlighted ? "#5fe6d9" : "#0b111a"}
                        stroke={highlighted ? "#5fe6d9" : "rgba(180,192,206,0.5)"}
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}

                {domainNodes.map((d, i) => {
                  const selected = i === active;
                  return (
                    <g key={d.slug}>
                      <circle
                        cx={d.x}
                        cy={d.y}
                        r={selected ? 14 : 8}
                        fill={selected ? "#5fe6d9" : "#0b111a"}
                        stroke={selected ? "#8cf2e8" : "rgba(95,230,217,0.6)"}
                        strokeWidth="1.6"
                      />
                    </g>
                  );
                })}
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  fill="#8cf2e8"
                  fontFamily="ui-monospace, monospace"
                  fontSize="12"
                >
                  {String(active + 1).padStart(2, "0")}/09
                </text>
              </svg>
              <p className="mt-2 text-center text-xs text-ink-faint">{copy.diagramCaption}</p>
            </div>

            <div className="md:col-span-7">
              {capabilitySlugs.map((slug, i) => {
                const item = capabilities[slug];
                const mapped = capabilityDivisionMap[slug];
                const selected = i === active;
                return (
                  <div
                    key={slug}
                    role="tabpanel"
                    id={`${baseId}-panel-${i}`}
                    aria-labelledby={`${baseId}-tab-${i}`}
                    tabIndex={0}
                    hidden={!selected}
                    className="border border-hairline border-l-2 border-l-accent/60 bg-raised p-6 sm:p-8"
                  >
                    <p className="font-mono text-xs text-accent">
                      {copy.inspectorLabel} · {String(i + 1).padStart(2, "0")} / 09
                    </p>
                    <h3 className="display-md mt-3 text-ink">{item.name}</h3>
                    <p className="mt-4 text-base leading-relaxed text-ink-muted">
                      <RichText text={item.summary} />
                    </p>

                    <p className="eyebrow mt-6 mb-2">{copy.mappedDivisionsLabel}</p>
                    <ul className="space-y-1.5">
                      {mapped.map((ds) => (
                        <li key={ds}>
                          <Link
                            href={localizeHref(`/engineering/${ds}`, locale)}
                            className="link-inline inline-flex min-h-10 items-center gap-2 text-sm font-medium"
                          >
                            {divisionNames[ds]}
                            <ArrowRightIcon size={14} />
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 grid gap-5 border-t border-hairline pt-5 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                          {copy.problemsLabel}
                        </p>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-ink-muted">
                          {item.problems.slice(0, 3).map((p, idx) => (
                            <li key={idx}>
                              <RichText text={p} />
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                          {copy.outcomesLabel}
                        </p>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-ink-muted">
                          {item.outcomes.slice(0, 3).map((o, idx) => (
                            <li key={idx}>
                              <RichText text={o} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible full index disclosure (native <details>, works with JS disabled) */}
      <details className="mt-10 border border-hairline bg-raised">
        <summary className="flex min-h-12 cursor-pointer items-center px-5 py-3 text-sm font-semibold text-ink hover:text-accent">
          {copy.allDomainsSummary}
        </summary>
        <div className="border-t border-hairline p-5 sm:p-6">
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilitySlugs.map((slug, i) => (
              <li key={slug}>
                <p className="font-semibold text-ink">
                  {String(i + 1).padStart(2, "0")} · {capabilities[slug].name}
                </p>
                <p className="mt-1 text-xs text-ink-faint">{copy.mappedDivisionsLabel}:</p>
                <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                  {capabilityDivisionMap[slug].map((ds) => (
                    <li key={ds}>
                      <Link
                        href={localizeHref(`/engineering/${ds}`, locale)}
                        className="link-inline inline-flex min-h-8 items-center text-xs"
                      >
                        {divisionNames[ds]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </details>
    </div>
  );
}
