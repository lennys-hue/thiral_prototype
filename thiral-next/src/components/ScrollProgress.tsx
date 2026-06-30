"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed top progress bar + toggles the solid header background past 40px scroll.
 * Reproduces the original page's scroll signature.
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.getElementById("site-header");
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const root = document.documentElement;
        const max = root.scrollHeight - root.clientHeight;
        const progress = max > 0 ? root.scrollTop / max : 0;

        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${progress})`;
        }
        header?.classList.toggle("solid", root.scrollTop > 40);
        frame = 0;
      });
    };

    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      document.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div id="progress" ref={barRef} aria-hidden="true" />;
}
