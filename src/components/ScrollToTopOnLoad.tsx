"use client";

import { useEffect } from "react";

/** Fresh visits / reloads always begin at the hero (mobile + desktop). */
export function ScrollToTopOnLoad() {
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    const scrollTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    scrollTop();

    // Run again after layout/paint — helps mobile browsers that restore scroll late.
    const raf = requestAnimationFrame(scrollTop);
    const t = window.setTimeout(scrollTop, 0);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, []);

  return null;
}