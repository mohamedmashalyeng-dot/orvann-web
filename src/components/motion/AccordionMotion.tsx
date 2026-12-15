"use client";

import { useEffect } from "react";

/** The home page's services list: one row open at a time (<details name="home-services">). */
const SELECTOR = ".orvann-home .service-card details";
const DURATION = 560;
const EASE = "cubic-bezier(.22, 1, .36, 1)";

const running = new WeakMap<HTMLDetailsElement, Animation>();

/** Grows or shrinks a row's height from what it shows now to `to`, then calls `done`. */
function slide(details: HTMLDetailsElement, from: number, to: number, done?: () => void) {
  details.style.overflow = "hidden";
  const animation = details.animate({ height: [`${from}px`, `${to}px`] }, { duration: DURATION, easing: EASE });
  running.set(details, animation);
  animation.onfinish = () => {
    running.delete(details);
    details.style.overflow = "";
    done?.();
  };
}

/** Stops a row's slide where it is, and gives back the height it had reached. */
function halt(details: HTMLDetailsElement) {
  const height = details.offsetHeight;
  const animation = running.get(details);
  if (animation) {
    animation.onfinish = null;
    animation.cancel();
    running.delete(details);
  }
  return height;
}

function close(details: HTMLDetailsElement) {
  const summary = details.querySelector("summary");
  if (!summary) return;
  const from = halt(details);
  // While it folds, the row leaves its group, so the row opening next does not shut it at once.
  const name = details.getAttribute("name");
  if (name) {
    details.dataset.name = name;
    details.removeAttribute("name");
  }
  details.dataset.closing = "";
  slide(details, from, summary.offsetHeight, () => {
    details.open = false;
    delete details.dataset.closing;
    if (details.dataset.name) details.setAttribute("name", details.dataset.name);
    delete details.dataset.name;
  });
}

function open(details: HTMLDetailsElement) {
  const name = details.getAttribute("name") ?? details.dataset.name;
  if (name) {
    document.querySelectorAll<HTMLDetailsElement>(`details[name="${CSS.escape(name)}"]`).forEach((other) => {
      if (other !== details && other.open) close(other);
    });
  }
  const from = halt(details);
  delete details.dataset.closing;
  if (details.dataset.name) details.setAttribute("name", details.dataset.name);
  delete details.dataset.name;
  details.open = true;
  slide(details, from, details.offsetHeight);
}

/**
 * The services list opens and folds smoothly: the row's height slides to its new size while
 * its text fades in (orvann-design.css, "The services list"), and the row that was open folds
 * away at the same time instead of vanishing.
 */
export function AccordionMotion() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const summary = (event.target as Element | null)?.closest?.("summary");
      const details = summary?.parentElement;
      if (!(details instanceof HTMLDetailsElement) || !details.matches(SELECTOR)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.preventDefault();
      if (details.open && details.dataset.closing === undefined) close(details);
      else open(details);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
