"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The header's menu button on narrow screens (the reference site's site.js): opens and closes
 * the navigation (#primary-menu, data-open), closes on Escape, and closes when the window
 * grows past the narrow layout.
 */
export function MenuToggle({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.getElementById("primary-menu")?.toggleAttribute("data-open", open);
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && button.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        button.current.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 851px)");
    const onWide = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, []);

  return (
    <button
      ref={button}
      type="button"
      className="menu-toggle"
      aria-expanded={open}
      aria-controls="primary-menu"
      aria-label={label}
      onClick={() => setOpen((value) => !value)}
    >
      <span className="menu-icon" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    </button>
  );
}
