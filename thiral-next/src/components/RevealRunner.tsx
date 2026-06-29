"use client";

import { useReveal } from "@/lib/useReveal";

/**
 * Headless client component that wires up scroll-reveal animations
 * for all `.reveal` elements rendered on the page.
 */
export default function RevealRunner() {
  useReveal();
  return null;
}
