"use client";

import { useEffect } from "react";

const LABELS = {
  en: { previous: "Previous images", next: "Next images" },
  ar: { previous: "الصور السابقة", next: "الصور التالية" },
};

const ARROW =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/**
 * A case study's imagery scrolls sideways (.tucano-filmstrip). Touch and trackpads swipe it;
 * for a mouse, two arrows beside the gallery's title move it by most of a screen, and dim at
 * either end. The row is written in the page files, so the arrows are added here.
 */
export function Filmstrips() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const labels = document.documentElement.lang === "ar" ? LABELS.ar : LABELS.en;

    document.querySelectorAll<HTMLElement>(".tucano-filmstrip").forEach((strip) => {
      // Sideways swipes over the row scroll the row, not the page (SmoothScroll: Lenis).
      strip.setAttribute("data-lenis-prevent-horizontal", "");
      const heading = strip.closest(".tucano-gallery")?.querySelector(":scope > .wrap");
      if (!heading) return;

      const controls = document.createElement("div");
      controls.className = "filmstrip-controls";
      const make = (label: string, step: 1 | -1) => {
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-label", label);
        button.innerHTML = ARROW;
        if (step < 0) button.querySelector("svg")!.style.rotate = "180deg";
        button.addEventListener("click", () => {
          // In Arabic the row runs right to left, so "next" scrolls towards the left.
          const direction = getComputedStyle(strip).direction === "rtl" ? -1 : 1;
          strip.scrollBy({ left: step * direction * strip.clientWidth * 0.8, behavior: "smooth" });
        });
        controls.append(button);
        return button;
      };
      const previous = make(labels.previous, -1);
      const next = make(labels.next, 1);

      const update = () => {
        const travel = strip.scrollWidth - strip.clientWidth;
        const position = Math.abs(strip.scrollLeft);
        controls.hidden = travel < 4;
        previous.disabled = position < 4;
        next.disabled = position > travel - 4;
      };
      heading.append(controls);
      update();
      strip.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      // Pictures load lazily: the row's length is known once they have.
      strip.querySelectorAll("img").forEach((image) => image.addEventListener("load", update));
      cleanups.push(() => {
        strip.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
        controls.remove();
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
