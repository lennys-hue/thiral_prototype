"use client";

import { useEffect, useRef } from "react";

const MEDIA_SELECTOR =
  "img, picture, video, canvas, svg, .hero, .ph, .sphoto, .brand";

type Point = {
  x: number;
  y: number;
  opacity: number;
};

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const current: Point = { x: window.innerWidth / 2, y: window.innerHeight / 2, opacity: 0 };
    const target: Point = { ...current };
    let frame = 0;

    const isEnabled = () => pointerQuery.matches && !motionQuery.matches;

    const requestFrame = () => {
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    const setTargetVisibility = (element: Element | null) => {
      target.opacity = element?.closest(MEDIA_SELECTOR) ? 0 : 1;
      requestFrame();
    };

    const animate = () => {
      const positionEase = 0.14;
      const opacityEase = 0.12;
      current.x += (target.x - current.x) * positionEase;
      current.y += (target.y - current.y) * positionEase;
      current.opacity += (target.opacity - current.opacity) * opacityEase;

      glow.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      glow.style.opacity = current.opacity.toFixed(3);

      const moving =
        Math.abs(target.x - current.x) > 0.2 ||
        Math.abs(target.y - current.y) > 0.2 ||
        Math.abs(target.opacity - current.opacity) > 0.01;

      frame = moving ? window.requestAnimationFrame(animate) : 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!isEnabled()) return;
      target.x = event.clientX;
      target.y = event.clientY;
      setTargetVisibility(document.elementFromPoint(event.clientX, event.clientY));
    };

    const onScroll = () => {
      if (!isEnabled()) return;
      setTargetVisibility(document.elementFromPoint(target.x, target.y));
    };

    const hide = () => {
      target.opacity = 0;
      requestFrame();
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) hide();
    };

    const onPreferenceChange = () => {
      if (!isEnabled()) {
        target.opacity = 0;
        current.opacity = 0;
        glow.style.opacity = "0";
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", hide);
    pointerQuery.addEventListener("change", onPreferenceChange);
    motionQuery.addEventListener("change", onPreferenceChange);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", hide);
      pointerQuery.removeEventListener("change", onPreferenceChange);
      motionQuery.removeEventListener("change", onPreferenceChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
