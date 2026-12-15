"use client";

import { useEffect } from "react";

/**
 * Where the slab's top edge is, as a share of the screen's height, when the cards begin to part
 * (just after it shows at the bottom of the screen) and when they have joined.
 */
const START = 0.95;
const END = 0.4;

/**
 * About: the two ideas under the introduction ("We start where you are" and "More than the sum
 * of our services") begin as a stack, the second hidden under the first, in the middle of the
 * slab. As soon as the slab rises into view the second slides out from under the first to its
 * place beside it, the first easing to its own side, until the two lie joined as one slab
 * before the slab reaches the middle of the screen. Nothing is pinned, so the page keeps its length;
 * scrolling back stacks them again. The progress is handed to CSS as --unfold (0 to 1), in
 * about-intro.css.
 *
 * Only where the two cards sit side by side; elsewhere, without JavaScript or with reduced
 * motion, they simply show side by side.
 */
export function ApproachUnfold() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".approach-stage");
    const slab = stage?.querySelector<HTMLElement>(".inner-approach");
    const [first, second] = slab ? Array.from(slab.querySelectorAll<HTMLElement>(":scope > article")) : [];
    if (!stage || !slab || !first || !second) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wide = window.matchMedia("(min-width: 960px)");
    let frame = 0;
    let active = false;
    let alive = true;
    let start = 0;
    let end = 0;

    const update = () => {
      frame = 0;
      if (!active) return;
      const top = slab.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, (start - top) / (start - end)));
      // Gentle at both ends, so the second card eases out and settles softly.
      const eased = t * t * t * (t * (t * 6 - 15) + 10);
      slab.style.setProperty("--unfold", eased.toFixed(4));
    };

    const stop = () => {
      if (!active) return;
      active = false;
      delete stage.dataset.unfold;
      for (const name of ["--unfold", "--unfold-a1", "--unfold-a2", "--unfold-s0"]) slab.style.removeProperty(name);
    };

    const measure = () => {
      if (!wide.matches) return stop();
      const viewport = window.innerHeight;
      start = viewport * START;
      end = viewport * END;

      // Where each card sits in the finished slab (offsets leave the transforms aside), and how
      // far each moves to stand in the middle of it.
      const centre = slab.clientWidth / 2;
      const a1 = centre - (first.offsetLeft + first.offsetWidth / 2);
      const a2 = centre - (second.offsetLeft + second.offsetWidth / 2);
      // Under the first card, the second is drawn a touch narrower than it, so only its lower
      // edge shows, as a card beneath another.
      const s0 = Math.min(1, first.offsetWidth / second.offsetWidth) * 0.94;

      slab.style.setProperty("--unfold-a1", `${a1.toFixed(1)}px`);
      slab.style.setProperty("--unfold-a2", `${a2.toFixed(1)}px`);
      slab.style.setProperty("--unfold-s0", s0.toFixed(4));
      stage.dataset.unfold = "";
      active = true;
      update();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    const resized = new ResizeObserver(() => measure());
    resized.observe(slab);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    document.fonts?.ready.then(() => alive && measure());

    return () => {
      alive = false;
      if (frame) cancelAnimationFrame(frame);
      resized.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      stop();
    };
  }, []);

  return null;
}
