"use client";

import { useSyncExternalStore } from "react";
import { PauseIcon, PlayIcon } from "@/components/icons";
import {
  getMotionServerSnapshot,
  isMotionAllowedNow,
  subscribeMotionPreference,
  toggleMotionPreference,
} from "@/lib/motion-preference";

export function MotionToggle({
  labelOn,
  labelOff,
  tone = "dark",
}: {
  /** Accessible label when motion is currently ON */
  labelOn: string;
  /** Accessible label when motion is currently OFF */
  labelOff: string;
  tone?: "dark" | "lumen";
}) {
  const isOn = useSyncExternalStore(
    subscribeMotionPreference,
    isMotionAllowedNow,
    getMotionServerSnapshot
  );
  const label = isOn ? labelOn : labelOff;
  const toneClass =
    tone === "lumen"
      ? "border-hairline text-ink-muted hover:border-accent hover:text-accent"
      : "border-hairline text-ink-muted hover:border-accent hover:text-accent";

  return (
    <button
      type="button"
      data-testid="motion-toggle"
      aria-label={label}
      aria-pressed={!isOn}
      onClick={toggleMotionPreference}
      title={label}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center border bg-transparent transition-colors duration-150 ${toneClass}`}
    >
      {isOn ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
    </button>
  );
}
