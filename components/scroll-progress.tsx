"use client";

import { useEffect, useState } from "react";
import { useSyncExternalStore } from "react";
import { getMotionServerSnapshot, isMotionAllowedNow, subscribeMotionPreference } from "@/lib/motion-preference";

export function ScrollProgress() {
  const motionAllowed = useSyncExternalStore(subscribeMotionPreference, isMotionAllowedNow, getMotionServerSnapshot);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!motionAllowed) return;
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [motionAllowed]);

  if (!motionAllowed) return null;
  return (
    <div aria-hidden="true" className="fixed top-0 left-0 z-[80] h-[2px] w-full bg-transparent">
      <div className="h-full bg-gradient-to-r from-red via-accent to-accent" style={{ width: `${pct}%` }} />
    </div>
  );
}
