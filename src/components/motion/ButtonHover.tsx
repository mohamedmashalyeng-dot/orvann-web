"use client";

import { useEffect } from "react";

/** What fills with a circle on hover (orvann-design.css, "The circle hover", and fill-hover.css). */
const SELECTOR = [
  // The blocks that fill on hover with the same circle (fill-hover.css).
  ".orvann-inner .inner-commitments-grid article",
  ".orvann-home .service-card summary",
  "main .tucano-back",
  "main .filmstrip-controls button",
  "div:is(.orvann-home, .orvann-inner, .orvann-rest) .button:not(.text-button)",
  ".form-scope button[type='submit']",
  "div:is(.orvann-home, .orvann-inner, .orvann-rest) .site-footer .footer-social a",
].join(", ");

/**
 * The circle hover, as the brand's rings: a circle grows out of the point where the pointer
 * enters a button until it fills it, and shrinks back into the point where the pointer leaves.
 * This only tells the CSS where that point is and how far the circle must reach; without it
 * the circle grows from the centre.
 */
export function ButtonHover() {
  useEffect(() => {
    const place = (event: PointerEvent) => {
      const button = (event.target as Element | null)?.closest?.<HTMLElement>(SELECTOR);
      if (!button) return;
      // Moving between the button's own parts is neither an entry nor an exit.
      const other = event.relatedTarget as Node | null;
      if (other && button.contains(other)) return;

      const box = button.getBoundingClientRect();
      const x = Math.min(Math.max(event.clientX - box.left, 0), box.width);
      const y = Math.min(Math.max(event.clientY - box.top, 0), box.height);
      const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
      button.style.setProperty("--hover-x", `${x}px`);
      button.style.setProperty("--hover-y", `${y}px`);
      button.style.setProperty("--hover-size", `${Math.ceil(reach * 2 + 4)}px`);
    };

    document.addEventListener("pointerover", place);
    document.addEventListener("pointerout", place);
    return () => {
      document.removeEventListener("pointerover", place);
      document.removeEventListener("pointerout", place);
    };
  }, []);

  return null;
}
