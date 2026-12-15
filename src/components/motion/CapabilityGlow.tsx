"use client";

import { useEffect } from "react";

/**
 * The About page's solution cards light up where the pointer passes: each card is handed the
 * pointer's place relative to itself (--x, --y), and about-expertise.css draws a glow there on
 * its border, so the light spills over the neighbouring cards too. Only with a real pointer.
 */
export function CapabilityGlow() {
  useEffect(() => {
    const grid = document.querySelector<HTMLElement>(".inner-expertise .inner-capabilities");
    if (!grid) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const cards = Array.from(grid.children) as HTMLElement[];
    let frame = 0;
    let point: { x: number; y: number } | null = null;

    const paint = () => {
      frame = 0;
      cards.forEach((card) => {
        if (!point) {
          card.style.removeProperty("--x");
          card.style.removeProperty("--y");
          return;
        }
        const box = card.getBoundingClientRect();
        card.style.setProperty("--x", `${(point.x - box.left).toFixed(1)}px`);
        card.style.setProperty("--y", `${(point.y - box.top).toFixed(1)}px`);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (event: PointerEvent) => {
      point = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeave = () => {
      point = null;
      schedule();
    };

    // Listened for on the section, so the light already gathers as the pointer nears the cards.
    const area = grid.closest("section") ?? grid;
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
