"use client";

import { useEffect } from "react";

/**
 * The monogram in the vision band starts as an O and a V set apart, and they slide together
 * as the band scrolls up into view: apart when the band first shows at the bottom of the
 * screen, joined once the band sits in the middle of the screen, where they lock with a
 * small snap. Scrolling back down parts them again. The progress is handed to CSS as
 * --merge (0 to 1); without JavaScript or with reduced motion the mark simply shows joined.
 */
export function VisionMerge() {
  useEffect(() => {
    const mark = document.querySelector<HTMLElement>(".vision-mark");
    if (!mark) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let joined = false;

    const update = () => {
      frame = 0;
      const band = (mark.closest("section") ?? mark).getBoundingClientRect();
      const viewport = window.innerHeight;
      // Measured on the band: from its top edge showing at the bottom of the screen to the
      // band sitting in the middle of the screen, where the mark is whole (locked a touch
      // before, so a band stopped about the middle never shows it a hair apart).
      const start = viewport;
      const end = (viewport - band.height) / 2 + viewport * 0.05;
      const raw = Math.min(1, Math.max(0, (start - band.top) / (start - end)));
      // Gentle at both ends, so the pieces are clearly apart when they first show.
      const eased = raw * raw * (3 - 2 * raw);
      mark.style.setProperty("--merge", eased.toFixed(4));

      const nowJoined = raw >= 1;
      if (nowJoined !== joined) {
        joined = nowJoined;
        mark.classList.toggle("is-joined", joined);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // The band's own fade-up (Reveals.tsx) moves the mark without a scroll.
    const figure = mark.parentElement;
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    figure?.addEventListener("transitionend", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      figure?.removeEventListener("transitionend", schedule);
      mark.classList.remove("is-joined");
      mark.style.removeProperty("--merge");
    };
  }, []);

  return null;
}
