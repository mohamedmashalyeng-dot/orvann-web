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

/** Rows whose cards take their turn: each one shows itself in full before the next begins. */
const SEQUENCES = "main .philosophy-grid";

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

    // A row in turn shows its cards one after another once it comes on screen. Scrolling on
    // never leaves a card behind: each also shows by the time the row has risen far enough for
    // it, so the last is in place before the row reaches the middle of the screen.
    const STEP = 600;
    const pending = Array.from(document.querySelectorAll<HTMLElement>(SEQUENCES))
      .filter((row) => row.getBoundingClientRect().top > fold)
      .map((row) => {
        row.dataset.sequence = "";
        return { row, cards: Array.from(row.children) as HTMLElement[], shown: 0, timer: 0 };
      });
    type Row = (typeof pending)[number];

    const show = (item: Row, delay: number) => {
      const card = item.cards[item.shown];
      card.style.setProperty("--seq-at", `${delay}ms`);
      card.dataset.step = "in";
      item.shown += 1;
      window.clearTimeout(item.timer);
      if (item.shown < item.cards.length) {
        item.timer = window.setTimeout(() => show(item, 0), STEP + delay);
      }
    };

    let frame = 0;
    const step = () => {
      frame = 0;
      const height = window.innerHeight;
      pending.forEach((item) => {
        const top = item.row.getBoundingClientRect().top;
        if (item.shown === 0 && top <= height * 0.9) show(item, 0);
        // A quick scroll that passes a card still brings it in a moment after the one before.
        let behind = 0;
        while (item.shown > 0 && item.shown < item.cards.length && top <= height * (0.9 - item.shown * 0.08)) {
          behind += 1;
          show(item, behind * 180);
        }
      });
      if (pending.every((item) => item.shown === item.cards.length)) window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    if (pending.length) {
      window.addEventListener("scroll", onScroll, { passive: true });
      step();
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      pending.forEach((item) => window.clearTimeout(item.timer));
    };
  }, []);

  return null;
}
