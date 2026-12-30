"use client";

type MotionPref = "auto" | "on" | "off";

const listeners = new Set<() => void>();
let cleanupGlobal: (() => void) | null = null;

export function readMotionPref(): MotionPref {
  if (typeof document === "undefined") return "auto";
  const d = document.documentElement.dataset.motion;
  if (d === "on" || d === "off") return d;
  return "auto";
}

export function isMotionAllowedNow(): boolean {
  const pref = readMotionPref();
  if (pref === "on") return true;
  if (pref === "off") return false;
  if (typeof window === "undefined") return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function setMotionPref(pref: MotionPref): void {
  document.documentElement.dataset.motion = pref;
  try {
    localStorage.setItem("beyond:motion", pref);
  } catch {
    // Ignore storage errors — preference applies to the current document.
  }
  listeners.forEach((l) => l());
}

export function toggleMotionPreference(): void {
  setMotionPref(isMotionAllowedNow() ? "off" : "on");
}

export function subscribeMotionPreference(callback: () => void): () => void {
  listeners.add(callback);

  if (!cleanupGlobal && typeof window !== "undefined") {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMql = () => listeners.forEach((l) => l());
    mql.addEventListener("change", onMql);

    const observer = new MutationObserver(() => {
      listeners.forEach((l) => l());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });

    cleanupGlobal = () => {
      mql.removeEventListener("change", onMql);
      observer.disconnect();
    };
  }

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0 && cleanupGlobal) {
      cleanupGlobal();
      cleanupGlobal = null;
    }
  };
}

export function getMotionServerSnapshot(): boolean {
  return true;
}
