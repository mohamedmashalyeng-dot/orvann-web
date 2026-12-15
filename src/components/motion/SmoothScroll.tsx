"use client";

import { useEffect } from "react";

/**
 * Smooth wheel scrolling, as on ORVANN's previous site (Lenis, with its settings there).
 * Touch keeps the device's own scrolling, and links within the page still jump natively,
 * apart from "back to top", which slides up.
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

      // "Back to top" slides the page up rather than jumping (Lenis sets the browser's
      // own smooth scrolling aside, so the link would otherwise jump).
      const toTop = (event: MouseEvent) => {
        const link = (event.target as Element | null)?.closest?.('a[href="#top"]');
        if (!link || event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        lenis.scrollTo(0, {
          duration: 1.4,
          easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
        });
      };
      document.addEventListener("click", toTop);

      stop = () => {
        document.removeEventListener("click", toTop);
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
