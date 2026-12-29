"use client";

import { useState } from "react";
import { RichText } from "@/components/rich-text";
import { technologyLayers, type TechnologyLayerSlug } from "@/lib/data/structure";
import type { TechnologyLayerCopy } from "@/lib/i18n/types";

export function TechStackExplorer({
  layersCopy,
  layerLabel,
  technologiesLabel,
  selectLayerAria,
}: {
  layersCopy: Record<TechnologyLayerSlug, TechnologyLayerCopy>;
  layerLabel: string;
  technologiesLabel: string;
  selectLayerAria: string;
}) {
  const [active, setActive] = useState(0);
  const activeLayer = technologyLayers[active];
  const activeCopy = layersCopy[activeLayer.slug];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Architectural cross-section stack */}
      <div className="lg:col-span-7">
        <div role="group" aria-label={selectLayerAria} className="space-y-2">
          {technologyLayers.map((layer, i) => {
            const selected = i === active;
            const copy = layersCopy[layer.slug];
            return (
              <button
                key={layer.slug}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(i)}
                className={`flex min-h-14 w-full items-center justify-between border px-4 py-3 text-left transition-all duration-150 sm:px-5 ${
                  selected
                    ? "border-accent bg-elevated text-ink"
                    : "border-hairline bg-raised text-ink-muted hover:border-hairline-strong"
                }`}
              >
                <span className="flex items-center gap-4">
                  <span className={`font-mono text-xs ${selected ? "text-accent" : "text-ink-faint"}`}>
                    L{i + 1}
                  </span>
                  <span className="text-base font-semibold">{copy.name}</span>
                </span>
                <span className="hidden max-w-[55%] truncate text-xs text-ink-faint sm:block">
                  {copy.role}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected layer detail */}
      <div className="lg:col-span-5">
        <div className="border border-hairline bg-raised p-6 sm:p-8" aria-live="polite">
          <p className="eyebrow">
            {layerLabel} {String(active + 1).padStart(2, "0")} / 06
          </p>
          <h3 className="display-md mt-3 text-ink">{activeCopy.name}</h3>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            <RichText text={activeCopy.description} />
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink-faint">
            {technologiesLabel}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2" lang="en" dir="ltr">
            {activeLayer.technologies.map((t) => (
              <li
                key={t}
                className="border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-accent"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
