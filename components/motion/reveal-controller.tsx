"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function motionAllowedNow(): boolean {
  const d = document.documentElement.dataset.motion;
  if (d === "on") return true;
  if (d === "off") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Single IntersectionObserver reveal controller for the whole document.
 * Content is visible by default (opacity: 1); elements only receive a one-shot
 * entrance animation (.reveal-in) when they enter the viewport while motion is allowed.
 * Never leaves anything invisible if JS, IO or motion is disabled.
 */
export function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    let observer: IntersectionObserver | null = null;

    const animateEntry = (el: Element) => {
      el.classList.remove("reveal-in");
      // Force style flush so re-adding retriggers animation cleanly.
      void (el as HTMLElement).offsetWidth;
      el.classList.add("reveal-in");
    };

    const start = () => {
      observer?.disconnect();
      if (!motionAllowedNow()) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              animateEntry(entry.target);
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        observer?.observe(el);
      });
    };

    start();

    // Re-evaluate if manual motion toggle changes data-motion.
    const attrObserver = new MutationObserver((records) => {
      for (const r of records) {
        if (r.attributeName === "data-motion") start();
      }
    });
    attrObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });

    return () => {
      observer?.disconnect();
      attrObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
