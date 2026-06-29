"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed top progress bar + toggles the solid header background past 40px scroll.
 * Reproduces the original page's scroll signature.
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      if (barRef.current) barRef.current.style.width = `${pct}%`;
      const header = document.getElementById("site-header");
      header?.classList.toggle("solid", h.scrollTop > 40);
    };

    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  return <div id="progress" ref={barRef} aria-hidden="true" />;
}
