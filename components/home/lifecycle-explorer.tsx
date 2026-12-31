"use client";

import { useState } from "react";
import { RichText } from "@/components/rich-text";
import {
  lifecycleFeedbackLinks,
  lifecycleSlugs,
  type LifecycleSlug,
} from "@/lib/data/structure";
import { plainText } from "@/lib/i18n/text";
import type { Dictionary } from "@/lib/i18n/types";

type LifecycleCopy = Dictionary["lifecycle"]["items"][LifecycleSlug];
type ReasonKey = (typeof lifecycleFeedbackLinks)[number]["reasonKey"];

export type LifecycleExplorerLabels = {
  stageLabel: string;
  objectiveLabel: string;
  deliverablesLabel: string;
  gateLabel: string;
  questionLabel: string;
  allStagesSummary: string;
};

const f = (n: number) => Math.round(n * 1000) / 1000;

export function LifecycleExplorer({
  labels,
  stages,
  feedbackReasons,
  idPrefix = "lifecycle",
}: {
  labels: LifecycleExplorerLabels;
  stages: Record<LifecycleSlug, LifecycleCopy>;
  feedbackReasons: Record<ReasonKey, string>;
  idPrefix?: string;
}) {
  const [active, setActive] = useState(0);
  const activeSlug = lifecycleSlugs[active];
  const activeStage = stages[activeSlug];

  // Circle geometry for the 9-stage interconnected ring
  const cx = 230;
  const cy = 230;
  const r = 156;
  const nodes = lifecycleSlugs.map((slug, i) => {
    const a = (i / lifecycleSlugs.length) * Math.PI * 2 - Math.PI / 2;
    return { slug, x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, a };
  });

  // Feedback arc curves (bow inward/outward cleanly)
  const feedbackArcs = lifecycleFeedbackLinks.map((link) => {
    const fromIdx = lifecycleSlugs.indexOf(link.from);
    const toIdx = lifecycleSlugs.indexOf(link.to);
    const p1 = nodes[fromIdx];
    const p2 = nodes[toIdx];
    // Control point pulled toward/through center depending on span
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const pull = link.from === link.to ? 0.2 : 0.28;
    const qx = mx + (cx - mx) * pull * 1.8;
    const qy = my + (cy - my) * pull * 1.8;
    return { link, d: `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}` };
  });

  return (
    <div>
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Cycle diagram + stage buttons */}
        <div className="lg:col-span-6">
          <svg
            viewBox="0 0 460 460"
            className="mx-auto block h-auto w-full max-w-[430px]"
            aria-hidden="true"
          >
            <defs>
              <marker
                id={`${idPrefix}-arrow`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M0 0 L10 5 L0 10 z" fill="#5fe6d9" />
              </marker>
              <marker
                id={`${idPrefix}-arrow-violet`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M0 0 L10 5 L0 10 z" fill="#b3a6ff" />
              </marker>
            </defs>

            <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(180,192,206,0.18)" strokeWidth="1.2" strokeDasharray="4 5" />

            {/* Forward ring arcs */}
            {nodes.map((n, i) => {
              const next = nodes[(i + 1) % nodes.length];
              const a0 = n.a + 0.09;
              const a1 = next.a - 0.09;
              const x0 = cx + Math.cos(a0) * r;
              const y0 = cy + Math.sin(a0) * r;
              const x1 = cx + Math.cos(a1) * r;
              const y1 = cy + Math.sin(a1) * r;
              return (
                <line
                  key={`fwd-${i}`}
                  x1={f(x0)}
                  y1={f(y0)}
                  x2={f(x1)}
                  y2={f(y1)}
                  stroke="rgba(95,230,217,0.4)"
                  strokeWidth="1.3"
                  markerEnd={`url(#${idPrefix}-arrow)`}
                />
              );
            })}

            {/* Feedback arcs — always visible, highlighted if touching active stage */}
            {feedbackArcs.map(({ link, d }) => {
              const touches =
                link.from === activeSlug || link.to === activeSlug;
              return (
                <path
                  key={link.reasonKey}
                  d={d}
                  fill="none"
                  stroke={touches ? "#b3a6ff" : "rgba(179,166,255,0.35)"}
                  strokeWidth={touches ? 2 : 1.1}
                  strokeDasharray={touches ? undefined : "4 4"}
                  markerEnd={`url(#${idPrefix}-arrow-violet)`}
                />
              );
            })}

            {nodes.map((n, i) => {
              const selected = i === active;
              return (
                <g key={n.slug}>
                  <circle
                    cx={f(n.x)}
                    cy={f(n.y)}
                    r={selected ? 22 : 15}
                    fill={selected ? "#5fe6d9" : "#080d15"}
                    stroke={selected ? "#8cf2e8" : "rgba(95,230,217,0.55)"}
                    strokeWidth="1.6"
                  />
                  <text
                    x={f(n.x)}
                    y={f(n.y + 4)}
                    textAnchor="middle"
                    fill={selected ? "#04060a" : "#f3f6f8"}
                    fontFamily="ui-monospace, monospace"
                    fontSize={selected ? "13" : "11"}
                    fontWeight="bold"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </text>
                </g>
              );
            })}

            <text
              x={cx}
              y={cy - 8}
              textAnchor="middle"
              fill="#8cf2e8"
              fontFamily="ui-monospace, monospace"
              fontSize="11"
            >
              {String(active + 1).padStart(2, "0")} / 09
            </text>
            <text
              x={cx}
              y={cy + 14}
              textAnchor="middle"
              fill="#b4c0ce"
              fontFamily="ui-monospace, monospace"
              fontSize="10"
            >
              CYCLE
            </text>
          </svg>

          {/* Manual stage buttons — keyboard & click friendly */}
          <div
            role="group"
            aria-label={labels.stageLabel}
            className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-3"
          >
            {lifecycleSlugs.map((slug, i) => {
              const selected = i === active;
              return (
                <button
                  key={slug}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(i)}
                  className={`min-h-12 border px-3 py-2.5 text-left text-xs font-medium leading-snug transition-all duration-200 ${
                    selected
                      ? "border-accent bg-accent text-accent-contrast shadow-[inset_0_0_0_1px_var(--accent)]"
                      : "border-hairline bg-raised text-ink-muted hover:border-accent/70 hover:bg-canvas hover:text-ink"
                  }`}
                >
                  <span className="mr-1 font-mono opacity-80">{String(i + 1).padStart(2, "0")}</span>
                  {plainText(stages[slug].name)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active stage inspector */}
        <div className="lg:col-span-6">
          <div key={activeSlug} className="border border-hairline bg-raised p-6 sm:p-8 lg:p-9 anim-fade-slide-up">
            <p className="eyebrow">
              {labels.stageLabel} · {String(active + 1).padStart(2, "0")} / 09
            </p>
            <h3 className="display-lg mt-4 text-ink">
              {activeStage.name}
            </h3>
            <p className="mt-2 text-base font-medium text-accent">
              <RichText text={activeStage.tagline} />
            </p>

            <dl className="mt-6 space-y-5 text-sm">
              <div className="border-l-2 border-accent pl-4">
                <dt className="font-semibold text-ink">{labels.questionLabel}</dt>
                <dd className="mt-1 text-ink-muted">
                  <RichText text={activeStage.question} />
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">{labels.objectiveLabel}</dt>
                <dd className="mt-1 leading-relaxed text-ink-muted">
                  <RichText text={activeStage.objective} />
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">{labels.deliverablesLabel}</dt>
                <dd className="mt-2">
                  <ul className="list-disc space-y-1.5 pl-5 text-ink-muted">
                    {activeStage.deliverables.map((d, idx) => (
                      <li key={idx}>
                        <RichText text={d} />
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="border-t border-hairline pt-4">
                <dt className="font-semibold text-accent">{labels.gateLabel}</dt>
                <dd className="mt-1 leading-relaxed text-ink-muted">
                  <RichText text={activeStage.qualityGate} />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Full ordered methodology in DOM (no-JS & screen-reader friendly) */}
      <details className="mt-10 border border-hairline bg-raised">
        <summary className="flex min-h-12 cursor-pointer items-center px-5 py-3 text-sm font-semibold text-ink hover:text-accent">
          {labels.allStagesSummary}
        </summary>
        <ol className="grid gap-6 border-t border-hairline p-6 md:grid-cols-3">
          {lifecycleSlugs.map((slug, i) => {
            const s = stages[slug];
            return (
              <li key={slug} className="border-l border-hairline pl-4">
                <p className="font-semibold text-ink">
                  {String(i + 1).padStart(2, "0")} · {s.name}
                </p>
                <p className="mt-1 text-xs text-accent">
                  <RichText text={s.tagline} />
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  <RichText text={s.objective} />
                </p>
              </li>
            );
          })}
        </ol>
      </details>
    </div>
  );
}
