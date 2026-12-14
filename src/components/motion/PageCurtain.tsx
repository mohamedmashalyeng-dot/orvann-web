"use client";

import { useEffect, useRef } from "react";
import { CURTAIN_KEY } from "./curtain";
import styles from "./PageCurtain.module.css";


const EASE_IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)";
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * Page transitions, as on ORVANN's previous site: a click on a link to another page of the
 * site drops a curtain in ORVANN blue with the monogram, and the next page opens by lifting
 * it. The page loads in full behind it (the site is static files, and the language switch
 * changes the document's lang and dir). Without JavaScript, with reduced motion, modifier
 * keys, new-tab targets or links within the same page, links behave as they always do.
 */
export function PageCurtain({ mark }: { mark: string }) {
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const curtain = curtainRef.current;
    if (!curtain) return;

    const reset = () => {
      curtain.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
      curtain.dataset.state = "idle";
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // The back button returns to the page the visitor came from, when it was on this site.
      const back =
        anchor.hasAttribute("data-back") &&
        window.history.length > 1 &&
        document.referrer.startsWith(window.location.origin + "/");
      if (back && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        event.preventDefault();
        window.history.back();
        return;
      }
      // Same page (#section links included): the browser scrolls there itself.
      if (!back && url.pathname === window.location.pathname) return;
      // Files rather than pages (the company profile's PDF, images) open as they are.
      if (/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith(".html")) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      event.preventDefault();
      if (curtain.dataset.state === "active") return;
      // The lift this page opened with is a CSS animation that would hold the curtain hidden.
      document.documentElement.classList.remove("curtain-in");
      curtain.dataset.state = "active";
      curtain
        .querySelector("[data-curtain-mark]")
        ?.animate(
          [
            { opacity: 0, transform: "translateY(24px) scale(0.9)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 500, delay: 180, easing: EASE_OUT, fill: "both" },
        );
      curtain
        .animate([{ transform: "translateY(100%)" }, { transform: "translateY(0%)" }], {
          duration: 560,
          easing: EASE_IN_OUT,
          fill: "forwards",
        })
        .finished.then(() => {
          try {
            sessionStorage.setItem(CURTAIN_KEY, "1");
          } catch {}
          if (back) window.history.back();
          else window.location.assign(url.href);
        })
        .catch(reset);
    };

    // Back and Forward can bring this page back from the browser's cache with the curtain
    // still down: lift it again.
    const onShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      reset();
      try {
        sessionStorage.removeItem(CURTAIN_KEY);
      } catch {}
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  return (
    <div ref={curtainRef} className={styles.curtain} data-state="idle" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves images as they are */}
      <img className={styles.mark} data-curtain-mark="" src={mark} alt="" aria-hidden="true" width="475" height="411" />
    </div>
  );
}
