"use client";

import { useEffect } from "react";

/** What rises into view as it scrolls in: titles, copy, cards, images and bands. */
const TARGETS = [
  "main h2",
  "main .heading",
  "main .section-intro",
  "main .services-intro > *",
  "main .service-card",
  "main .about-item",
  "main .vision-art",
  "main .philosophy-grid article",
  "main .inner-split > *",
  "main .inner-statement",
  "main .inner-approach-grid article",
  "main .inner-vision-grid article",
  "main .inner-commitments-grid article",
  "main .inner-capabilities li",
  "main .solution-card",
  "main .rest-offering-grid li",
  "main .rest-split > *",
  "main .tucano-intro",
  "main .tucano-chapter",
  "main .tucano-feature-card",
  "main .gallery-project",
  "main .tucano-filmstrip",
  "main .contact-direct",
  "main .cta-inner > *",
  "main figure",
].join(", ");

/** Banners open on their own entrance (orvann-design.css), so nothing in them waits for a scroll. */
const BANNERS = ".hero, .inner-hero, .rest-hero, .tucano-hero, .works-intro";

/**
 * Section reveals, as on ORVANN's previous site: each block fades up once as it scrolls into
 * view, a little after the one before it in the same row. Only what is still below the fold
 * when the page opens waits for the scroll, so nothing is ever hidden that was already seen.
 * Without JavaScript or with reduced motion, everything simply shows.
 */
export function Reveals() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const fold = window.innerHeight * 0.9;
    const all = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const targets = all.filter(
      (element) =>
        !element.closest(BANNERS) &&
        // The outermost block moves; what is inside it moves with it.
        !all.some((other) => other !== element && other.contains(element)) &&
        element.getBoundingClientRect().top > fold,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const arriving = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement);
        // Blocks arriving together step in one after another.
        arriving.forEach((element, index) => {
          element.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 80}ms`);
          element.dataset.reveal = "in";
          observer.unobserve(element);
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    targets.forEach((element) => {
      element.dataset.reveal = "";
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
