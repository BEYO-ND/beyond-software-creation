"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { PauseIcon, PlayIcon } from "@/components/icons";
import { RichText } from "@/components/rich-text";
import {
  advanceAngles,
  buildCoreScene,
  POSTER_ANGLES,
  TESSERACT,
  type RotationAngles,
} from "@/lib/core/hypercube";
import {
  getMotionServerSnapshot,
  isMotionAllowedNow,
  subscribeMotionPreference,
} from "@/lib/motion-preference";
import type { Dictionary } from "@/lib/i18n/types";

type Scene = ReturnType<typeof buildCoreScene>;
type HeroCoreCopy = Pick<
  Dictionary["hero"],
  "visualLabel" | "visualCaption" | "pauseAria" | "resumeAria" | "staticNote"
>;

function saveDataActive(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  return Boolean(nav.connection?.saveData);
}

// Round to a stable precision so SSR/CSR HTML attribute serialization is identical across JS engines.
const f = (n: number) => Math.round(n * 1000) / 1000;

function facePoints(scene: Scene, indices: number[], inner: boolean): string {
  const pts = inner ? scene.innerPoints : scene.outerPoints;
  return indices.map((i) => `${f(pts[i].x).toFixed(2)},${f(pts[i].y).toFixed(2)}`).join(" ");
}

function drawScene2D(
  ctx: CanvasRenderingContext2D,
  scene: Scene,
  width: number,
  height: number,
  scaleX: number
) {
  ctx.save();
  ctx.scale(scaleX, scaleX);

  // Concentric drafting rings & crosshairs (architectural reference frame)
  ctx.strokeStyle = "rgba(180, 192, 206, 0.10)";
  ctx.lineWidth = 1;
  for (const r of [92, 168, 244]) {
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(width / 2, 22);
  ctx.lineTo(width / 2, height - 22);
  ctx.moveTo(22, height / 2);
  ctx.lineTo(width - 22, height / 2);
  ctx.stroke();

  // Sparse constellation links from orbit nodes to nearest outer vertices
  for (let i = 0; i < scene.orbitPoints.length; i++) {
    const o = scene.orbitPoints[i];
    let nearest = 0;
    let best = Infinity;
    for (let j = 0; j < scene.outerPoints.length; j++) {
      const p = scene.outerPoints[j];
      const d = (p.x - o.x) ** 2 + (p.y - o.y) ** 2;
      if (d < best) {
        best = d;
        nearest = j;
      }
    }
    const p = scene.outerPoints[nearest];
    ctx.strokeStyle = "rgba(95, 230, 217, 0.13)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(o.x, o.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  // Depth-sorted translucent facets
  for (const f of scene.facesSorted) {
    const pts = f.inner ? scene.innerPoints : scene.outerPoints;
    // Map z to alpha: closer (smaller z) slightly brighter
    const depthFactor = Math.max(0, Math.min(1, (4.2 - f.z) / 8.4));
    ctx.fillStyle = f.inner
      ? `rgba(179, 166, 255, ${(0.016 + depthFactor * 0.055).toFixed(4)})`
      : `rgba(95, 230, 217, ${(0.014 + depthFactor * 0.05).toFixed(4)})`;
    ctx.beginPath();
    f.indices.forEach((idx, idxPos) => {
      const pt = pts[idx];
      if (idxPos === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.closePath();
    ctx.fill();
  }

  // Inner-to-outer dimensional connectors
  ctx.lineWidth = 0.8;
  for (const [a, b] of scene.connectorPairs) {
    const p1 = scene.outerPoints[a];
    const p2 = scene.innerPoints[b];
    ctx.strokeStyle = "rgba(179, 166, 255, 0.24)";
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  // Inner tesseract edges
  for (const [a, b] of TESSERACT.edges) {
    const p1 = scene.innerPoints[a];
    const p2 = scene.innerPoints[b];
    const near = Math.max(0, Math.min(1, (4 - (p1.z + p2.z) * 0.5) / 8));
    ctx.strokeStyle = `rgba(179, 166, 255, ${(0.3 + near * 0.55).toFixed(3)})`;
    ctx.lineWidth = 0.8 + near * 0.5;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  // Outer tesseract edges — sorted far-to-near so crisp highlights sit on top
  const sortedEdges = TESSERACT.edges
    .map(([a, b]) => ({
      a,
      b,
      z: (scene.outerPoints[a].z + scene.outerPoints[b].z) * 0.5,
    }))
    .sort((e1, e2) => e2.z - e1.z);

  for (const e of sortedEdges) {
    const p1 = scene.outerPoints[e.a];
    const p2 = scene.outerPoints[e.b];
    const near = Math.max(0, Math.min(1, (4.2 - e.z) / 8.4));
    ctx.strokeStyle =
      near > 0.55
        ? `rgba(140, 242, 232, ${(0.38 + near * 0.58).toFixed(3)})`
        : `rgba(95, 230, 217, ${(0.2 + near * 0.55).toFixed(3)})`;
    ctx.lineWidth = 0.85 + near * 1.05;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  // Inner vertices
  for (const p of scene.innerPoints) {
    ctx.fillStyle = "rgba(179, 166, 255, 0.9)";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Outer vertices
  for (const p of scene.outerPoints) {
    const near = Math.max(0, Math.min(1, (4.2 - p.z) / 8.4));
    ctx.fillStyle = "#04060a";
    ctx.strokeStyle = near > 0.5 ? "#8cf2e8" : "#5fe6d9";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.2 + near * 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 9 capability orbit nodes
  scene.orbitPoints.forEach((p, i) => {
    const highlight = i % 3 === 0;
    ctx.fillStyle = "#04060a";
    ctx.strokeStyle = highlight ? "#8cf2e8" : "rgba(180, 192, 206, 0.65)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(p.x, p.y, highlight ? 4.6 : 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  ctx.restore();
}

export function DimensionalCore({ copy }: { copy: HeroCoreCopy }) {
  const motionAllowed = useSyncExternalStore(
    subscribeMotionPreference,
    isMotionAllowedNow,
    getMotionServerSnapshot
  );

  const [userPaused, setUserPaused] = useState(false);
  const [posterFallback, setPosterFallback] = useState(false);
  const [canvasVisible, setCanvasVisible] = useState(false);
  const [reducedData, setReducedData] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const anglesRef = useRef<RotationAngles>({ ...POSTER_ANGLES });
  const tiltTargetRef = useRef({ x: 0, y: 0 });
  const tiltRef = useRef({ x: 0, y: 0 });
  const intersectingRef = useRef(true);
  const pausedRef = useRef(userPaused);
  pausedRef.current = userPaused;

  const posterScene = useMemo(() => buildCoreScene(POSTER_ANGLES, 560, 560), []);
  const posterEdges = useMemo(() => {
    const sorted = TESSERACT.edges
      .map(([a, b]) => ({
        a,
        b,
        z: (posterScene.outerPoints[a].z + posterScene.outerPoints[b].z) * 0.5,
      }))
      .sort((e1, e2) => e2.z - e1.z);
    return sorted;
  }, [posterScene]);

  useEffect(() => {
    setReducedData(saveDataActive());
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          intersectingRef.current = entry.isIntersecting;
        }
      },
      { rootMargin: "80px", threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Progressive Canvas 2D loop — runs ONLY when motion allowed, tab visible, onscreen and unpaused.
  useEffect(() => {
    if (!motionAllowed || reducedData || posterFallback) {
      setCanvasVisible(false);
      return;
    }
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let slowFrames = 0;
    let currentDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let logicalSize = 560;

    const resizeBacking = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(1, rect.width);
      const cssH = Math.max(1, rect.height);
      logicalSize = 560;
      let dpr = currentDpr;
      if (cssW * cssH * dpr * dpr > 2_200_000) {
        dpr = Math.sqrt(2_200_000 / (cssW * cssH));
      }
      const bw = Math.round(cssW * dpr);
      const bh = Math.round(cssH * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      return { scaleX: bw / logicalSize };
    };

    let resizeBackingCache = { scaleX: 1 };

    const renderFrame = (dt: number) => {
      anglesRef.current = advanceAngles(anglesRef.current, dt);
      tiltRef.current.x += (tiltTargetRef.current.x - tiltRef.current.x) * 0.08;
      tiltRef.current.y += (tiltTargetRef.current.y - tiltRef.current.y) * 0.08;
      const a = anglesRef.current;
      const scene = buildCoreScene(
        {
          xw: a.xw + tiltRef.current.y * 0.6,
          yw: a.yw,
          zw: a.zw,
          xy: a.xy + tiltRef.current.x * 0.6,
          yz: a.yz + tiltRef.current.x * 0.4,
          xz: a.xz,
        },
        logicalSize,
        logicalSize
      );
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawScene2D(ctx, scene, logicalSize, logicalSize, resizeBackingCache.scaleX);
    };

    const refreshScale = () => {
      resizeBackingCache = resizeBacking();
    };
    refreshScale();

    const loop = (now: number) => {
      if (!running) return;
      if (document.visibilityState !== "visible" || !intersectingRef.current) {
        stop();
        return;
      }
      const rawDeltaMs = lastTime ? now - lastTime : 16.7;
      lastTime = now;

      // Hysteresis: sustained slow frame intervals -> lower DPR, then fall back to poster.
      if (rawDeltaMs > 38) {
        if (currentDpr > 1.0) {
          currentDpr = 1.0;
          refreshScale();
        }
        slowFrames = rawDeltaMs > 50 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
        if (slowFrames > 90) {
          stop();
          setCanvasVisible(false);
          setPosterFallback(true);
          return;
        }
      } else {
        slowFrames = Math.max(0, slowFrames - 1);
      }

      const dt = Math.min(0.05, Math.max(0, rawDeltaMs / 1000));
      renderFrame(dt);
      rafId = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || pausedRef.current) return;
      if (document.visibilityState !== "visible" || !intersectingRef.current) return;
      refreshScale();
      renderFrame(0);
      setCanvasVisible(true);
      running = true;
      lastTime = 0;
      rafId = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const onVisibility = () => {
      if (document.visibilityState !== "visible") stop();
      else start();
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const isIn = entries.some((e) => e.isIntersecting);
              intersectingRef.current = isIn;
              if (isIn) start();
              else stop();
            },
            { rootMargin: "60px", threshold: 0.02 }
          )
        : null;
    io?.observe(wrap);

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(refreshScale) : null;
    ro?.observe(wrap);

    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      io?.disconnect();
      ro?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [motionAllowed, reducedData, posterFallback, userPaused]);

  const isStatic = !motionAllowed || reducedData || posterFallback;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch" || !motionAllowed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    tiltTargetRef.current = { x: nx, y: ny };
  }

  function handlePointerLeave() {
    tiltTargetRef.current = { x: 0, y: 0 };
  }

  return (
    <figure className="m-0 w-full" data-testid="dimensional-core">
      <div
        ref={wrapRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="bg-blueprint relative aspect-square w-full overflow-hidden border border-hairline bg-[#0d0d0c]"
        style={{ touchAction: "pan-y" }}
      >
        {/* Corner registration marks */}
        <span aria-hidden="true" className="anim-pulse-soft pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-white/30" />
        <span aria-hidden="true" className="anim-pulse-soft pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-white/30" />
        <span aria-hidden="true" className="anim-pulse-soft pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-white/30" />
        <span aria-hidden="true" className="anim-pulse-soft pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-white/30" />

        {/* SSR static vector poster — always present underneath */}
        <svg
          viewBox="0 0 560 560"
          className="block h-full w-full"
          role="img"
          aria-label={copy.visualLabel}
        >
          <g stroke="rgba(180,192,206,0.10)" fill="none">
            <circle cx="280" cy="280" r="92" />
            <circle cx="280" cy="280" r="168" />
            <circle cx="280" cy="280" r="244" />
            <line x1="280" y1="22" x2="280" y2="538" />
            <line x1="22" y1="280" x2="538" y2="280" />
          </g>

          {/* Sparse constellation links */}
          <g stroke="rgba(95,230,217,0.13)" strokeWidth="0.8">
            {posterScene.orbitPoints.map((o, i) => {
              let nearest = 0;
              let best = Infinity;
              posterScene.outerPoints.forEach((p, j) => {
                const d = (p.x - o.x) ** 2 + (p.y - o.y) ** 2;
                if (d < best) {
                  best = d;
                  nearest = j;
                }
              });
              const p = posterScene.outerPoints[nearest];
              return <line key={i} x1={f(o.x)} y1={f(o.y)} x2={f(p.x)} y2={f(p.y)} />;
            })}
          </g>

          {/* Depth-sorted facets */}
          {posterScene.facesSorted.map((f, idx) => {
            const depthFactor = Math.max(0, Math.min(1, (4.2 - f.z) / 8.4));
            return (
              <polygon
                key={idx}
                points={facePoints(posterScene, f.indices, f.inner)}
                fill={
                  f.inner
                    ? `rgba(179,166,255,${(0.016 + depthFactor * 0.055).toFixed(3)})`
                    : `rgba(95,230,217,${(0.014 + depthFactor * 0.05).toFixed(3)})`
                }
              />
            );
          })}

          {/* Dimensional connectors */}
          <g stroke="rgba(179,166,255,0.24)" strokeWidth="0.8">
            {posterScene.connectorPairs.map(([a, b]) => (
              <line
                key={`c-${a}-${b}`}
                x1={f(posterScene.outerPoints[a].x)}
                y1={f(posterScene.outerPoints[a].y)}
                x2={f(posterScene.innerPoints[b].x)}
                y2={f(posterScene.innerPoints[b].y)}
              />
            ))}
          </g>

          {/* Inner edges */}
          <g stroke="#b3a6ff" strokeLinecap="round">
            {TESSERACT.edges.map(([a, b], i) => {
              const p1 = posterScene.innerPoints[a];
              const p2 = posterScene.innerPoints[b];
              const near = Math.max(0, Math.min(1, (4 - (p1.z + p2.z) * 0.5) / 8));
              return (
                <line
                  key={`ie-${i}`}
                  x1={f(p1.x)}
                  y1={f(p1.y)}
                  x2={f(p2.x)}
                  y2={f(p2.y)}
                  strokeOpacity={f(0.3 + near * 0.55)}
                  strokeWidth={f(0.8 + near * 0.5)}
                />
              );
            })}
          </g>

          {/* Outer edges */}
          <g strokeLinecap="round">
            {posterEdges.map((e, i) => {
              const p1 = posterScene.outerPoints[e.a];
              const p2 = posterScene.outerPoints[e.b];
              const near = Math.max(0, Math.min(1, (4.2 - e.z) / 8.4));
              return (
                <line
                  key={`oe-${i}`}
                  x1={f(p1.x)}
                  y1={f(p1.y)}
                  x2={f(p2.x)}
                  y2={f(p2.y)}
                  stroke={near > 0.55 ? "#8cf2e8" : "#5fe6d9"}
                  strokeOpacity={f(near > 0.55 ? 0.38 + near * 0.58 : 0.2 + near * 0.55)}
                  strokeWidth={f(0.85 + near * 1.05)}
                />
              );
            })}
          </g>

          {/* Inner vertices */}
          {posterScene.innerPoints.map((p, i) => (
            <circle key={`iv-${i}`} cx={f(p.x)} cy={f(p.y)} r={2.1} fill="#b3a6ff" fillOpacity={0.9} />
          ))}

          {/* Outer vertices */}
          {posterScene.outerPoints.map((p, i) => {
            const near = Math.max(0, Math.min(1, (4.2 - p.z) / 8.4));
            return (
              <circle
                key={`ov-${i}`}
                cx={f(p.x)}
                cy={f(p.y)}
                r={f(2.2 + near * 1.6)}
                fill="#04060a"
                stroke={near > 0.5 ? "#8cf2e8" : "#5fe6d9"}
                strokeWidth={1.4}
              />
            );
          })}

          {/* 9 orbit nodes */}
          {posterScene.orbitPoints.map((p, i) => (
            <circle
              key={`op-${i}`}
              cx={f(p.x)}
              cy={f(p.y)}
              r={i % 3 === 0 ? 4.6 : 3.2}
              fill="#04060a"
              stroke={i % 3 === 0 ? "#8cf2e8" : "#b4c0ce"}
              strokeOpacity={i % 3 === 0 ? 1 : 0.65}
              strokeWidth={1.3}
            />
          ))}

          {/* Technical plate annotations */}
          <g fill="#b4b2aa" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="1">
            <text x="24" y="42">SO(4) · 4D→3D→2D</text>
            <text x="536" y="42" textAnchor="end">16V · 32E</text>
            <text x="24" y="524">W-PLANE</text>
            <text x="536" y="524" textAnchor="end">09 NODES</text>
          </g>
        </svg>

        {/* Progressive Canvas 2D layer — only mounted when motion allowed */}
        {!isStatic ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500"
            style={{ opacity: canvasVisible ? 1 : 0 }}
          />
        ) : null}

        {/* Motion / pause control inside visual frame */}
        {!isStatic ? (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <button
              type="button"
              aria-label={userPaused ? copy.resumeAria : copy.pauseAria}
              aria-pressed={userPaused}
              onClick={() => setUserPaused((p) => !p)}
              title={userPaused ? copy.resumeAria : copy.pauseAria}
              className="inline-flex min-h-11 max-w-[calc(100%-2rem)] items-center justify-center gap-2 whitespace-normal border border-hairline-strong bg-[#0d0d0c]/95 px-3.5 text-center text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {userPaused ? <PlayIcon size={14} /> : <PauseIcon size={14} />}
              <span>{userPaused ? copy.resumeAria : copy.pauseAria}</span>
            </button>
          </div>
        ) : null}
      </div>

      <figcaption className="mt-4 text-xs leading-relaxed text-ink-faint">
        {isStatic ? <span className="block text-ink-muted">{copy.staticNote}</span> : null}
        <span className="mt-1 block">
          <RichText text={copy.visualCaption} />
        </span>
      </figcaption>
    </figure>
  );
}
