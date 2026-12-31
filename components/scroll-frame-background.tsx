"use client";

import { useEffect, useRef } from "react";
import { useSyncExternalStore } from "react";
import { getMotionServerSnapshot, isMotionAllowedNow, subscribeMotionPreference } from "@/lib/motion-preference";

const FRAME_COUNT = 900;
const FRAME_DIR = "/videos/frames";
const PAD = 4;

function frameSrc(index: number) {
  const n = Math.max(1, Math.min(FRAME_COUNT, Math.floor(index) + 1));
  return `${FRAME_DIR}/frame-${String(n).padStart(PAD, "0")}.jpg`;
}

export function ScrollFrameBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motionAllowed = useSyncExternalStore(subscribeMotionPreference, isMotionAllowedNow, getMotionServerSnapshot);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images = new Map<number, HTMLImageElement>();
    const loading = new Set<number>();
    let current = 1;
    let raf = 0;
    let destroyed = false;

    const load = (index: number) => {
      const n = Math.max(1, Math.min(FRAME_COUNT, index));
      if (images.has(n) || loading.has(n)) return;
      loading.add(n);
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(n);
      img.onload = () => {
        loading.delete(n);
        if (!destroyed) images.set(n, img);
        if (n === current) scheduleDraw();
      };
      img.onerror = () => { loading.delete(n); };
    };

    const preloadWindow = (center: number) => {
      const small = typeof window !== "undefined" && window.innerWidth < 768;
      const near = small ? 10 : 24;
      const far = small ? 50 : 120;
      const step = small ? 15 : 10;
      // prioritize near frames
      for (let d = 0; d <= near; d++) {
        load(center + d);
        load(center - d);
      }
      // sparse preload ahead/behind
      for (let d = near + 10; d <= far; d += step) {
        load(center + d);
        load(center - d);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const nextW = Math.floor(w * dpr);
      const nextH = Math.floor(h * dpr);
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        canvas.style.width = w + "px";
        canvas.style.height = h + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const nearestLoaded = (index: number) => {
      if (images.has(index)) return images.get(index);
      for (let d = 1; d < 60; d++) {
        const a = index - d;
        const b = index + d;
        if (a >= 1 && images.has(a)) return images.get(a);
        if (b <= FRAME_COUNT && images.has(b)) return images.get(b);
      }
      return images.get(1);
    };

    const drawFrame = (index: number) => {
      const img = nearestLoaded(index);
      resize();
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      if (!img || !img.complete || img.naturalWidth === 0) {
        ctx.fillStyle = "#0a0a0a";
        ctx.fillRect(0, 0, w, h);
        return;
      }
      // cover
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const scheduleDraw = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        drawFrame(current);
      });
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0;
      // tiny scroll maps to frame changes: use full range
      const next = Math.max(1, Math.min(FRAME_COUNT, Math.round(progress * (FRAME_COUNT - 1)) + 1));
      if (next !== current) {
        current = next;
        preloadWindow(current);
        scheduleDraw();
      }
    };

    // initial
    load(1);
    for (let i = 2; i <= 30; i++) load(i);
    resize();
    drawFrame(1);

    // When not motion-allowed, keep static first frame
    if (!motionAllowed) {
      const img = new Image();
      img.src = frameSrc(1);
      img.onload = () => { images.set(1, img); drawFrame(1); };
      window.addEventListener("resize", () => drawFrame(1), { passive: true });
      return () => {
        destroyed = true;
        window.removeEventListener("resize", () => drawFrame(1));
      };
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", scheduleDraw, { passive: true });
    onScroll();

    return () => {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", scheduleDraw);
    };
  }, [motionAllowed]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0a0a0a]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-[#0a0a0a]/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/40 via-transparent to-[#0a0a0a]/50" />
    </div>
  );
}
