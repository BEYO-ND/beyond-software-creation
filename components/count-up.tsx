"use client";

import { useEffect, useRef, useState } from "react";
import { useSyncExternalStore } from "react";
import { getMotionServerSnapshot, isMotionAllowedNow, subscribeMotionPreference } from "@/lib/motion-preference";

export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const motionAllowed = useSyncExternalStore(subscribeMotionPreference, isMotionAllowedNow, getMotionServerSnapshot);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!motionAllowed) { setN(value); return; }
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let started = false;
    const obs = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && !started) {
        started = true;
        const start = performance.now();
        const dur = 1200;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          setN(Math.round(eased * value));
          if (t < 1) raf = requestAnimationFrame(tick);
          else { setN(value); setDone(true); }
        };
        raf = requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [motionAllowed, value]);

  return <span ref={ref}>{motionAllowed ? n : value}{suffix}</span>;
}
