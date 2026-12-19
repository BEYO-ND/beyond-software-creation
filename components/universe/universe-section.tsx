"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { divisions } from "@/lib/site";

const UniverseScene = dynamic(
  () => import("./universe-scene").then((mod) => mod.UniverseScene),
  { ssr: false },
);

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export function UniverseSection() {
  const [mounted, setMounted] = useState(false);
  const [webgl, setWebgl] = useState(false);
  const [quality, setQuality] = useState<"low" | "high">("low");
  const [active, setActive] = useState(0);
  const [motionPaused, setMotionPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    setMounted(true);
    const canvas = document.createElement("canvas");
    setWebgl(Boolean(canvas.getContext("webgl2")));
    const small = window.matchMedia("(max-width: 767px)").matches;
    setQuality(small || window.devicePixelRatio > 2 ? "low" : "high");
  }, []);

  const reducedMotion = prefersReducedMotion || motionPaused;
  const division = divisions[active];

  return (
    <section className="border-b border-hairline">
      <div className="container-page py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">The Universe</p>
            <h2 className="display-md mt-5 max-w-3xl">Step inside the practice.</h2>
            <p className="measure mt-4 text-ink-muted">
              An interactive map of the eight Engineering Divisions. The HTML
              list carries the same information; 3D is an enhancement.
            </p>
          </div>
          <Link href="/engineering" className="link-arrow">
            All divisions <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-2xl border border-hairline bg-void-950">
            <div className="aspect-[4/3] w-full">
              {mounted && webgl ? (
                <UniverseScene
                  active={active}
                  onSelect={setActive}
                  reducedMotion={reducedMotion}
                  quality={quality}
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <div
                    aria-hidden="true"
                    className="h-20 w-20 rounded-full border border-dashed border-hairline-strong"
                  />
                  <p className="max-w-xs text-sm text-ink-muted">
                    {mounted
                      ? "3D is unavailable on this device. The full division list is below."
                      : "Loading the interactive universe…"}
                  </p>
                </div>
              )}
            </div>
            <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
              <span>Capability Universe</span>
              <span>{mounted && webgl ? `3D · ${quality}` : "HTML"}</span>
            </div>
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4">
              <p className="text-[11px] text-ink-faint">
                Select a node or use the list
              </p>
              {mounted && webgl ? (
                <button
                  type="button"
                  onClick={() => setMotionPaused((value) => !value)}
                  aria-pressed={motionPaused}
                  className="min-h-9 rounded-md border border-hairline px-3 text-xs text-ink-muted transition-colors hover:text-ink"
                >
                  {motionPaused ? "Resume motion" : "Pause motion"}
                </button>
              ) : null}
            </div>
          </div>

          <div>
            <ul className="grid gap-1">
              {divisions.map((item, index) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={index === active}
                    className={`flex w-full items-center gap-4 rounded-md border px-4 py-3 text-left text-sm transition-colors ${
                      index === active
                        ? "border-hairline-strong bg-glass text-ink"
                        : "border-transparent text-ink-muted hover:bg-glass hover:text-ink"
                    }`}
                  >
                    <span className="font-mono text-xs text-ink-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>

            <div aria-live="polite" className="surface-card mt-4 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                Selected division
              </p>
              <h3 className="mt-3 font-display text-xl">{division.name}</h3>
              <p className="mt-1 text-sm text-accent">{division.mandate}</p>
              <p className="mt-3 text-sm text-ink-muted">{division.summary}</p>
              <Link
                href={`/engineering/${division.slug}`}
                className="link-arrow mt-5"
              >
                Open division <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
