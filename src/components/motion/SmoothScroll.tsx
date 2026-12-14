"use client";

import { useEffect } from "react";

/**
 * Smooth wheel scrolling, as on ORVANN's previous site (Lenis, with its settings there).
 * Touch keeps the device's own scrolling, and links within the page still jump natively.
 * It pauses while the phone menu holds the page still (html.menu-open), and stays off
 * with reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let active = true;

    import("lenis").then(({ default: Lenis }) => {
      if (!active) return;
      const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1, autoRaf: true });
      const root = document.documentElement;
      const followMenu = new MutationObserver(() => {
        if (root.classList.contains("menu-open")) lenis.stop();
        else lenis.start();
      });
      followMenu.observe(root, { attributes: true, attributeFilter: ["class"] });
      stop = () => {
        followMenu.disconnect();
        lenis.destroy();
      };
    });

    return () => {
      active = false;
      stop?.();
    };
  }, []);

  return null;
}
