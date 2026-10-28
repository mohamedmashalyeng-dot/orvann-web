import type { CSSProperties } from "react";
import type { SiteContent } from "@/content/types";
import { Logo } from "@/components/ui/Logo";
import styles from "./LaunchIntro.module.css";

/*
 * The flight, in the map's own units (viewBox 0 0 1000 320): an arc of a circle centred at
 * (500, 560) with a radius of 500, from 55° west of its top (Cairo) to 55° east (the UAE).
 * The plane rides it by turning about that centre, so it always faces along the route.
 * LaunchIntro.module.css holds the same centre and angles, and places the city names.
 */
const ROUTE = "M90.4 273.2A500 500 0 0 1 909.6 273.2";
const FROM = { x: 90.4, y: 273.2 };
const TO = { x: 909.6, y: 273.2 };

/** A plane seen from above, nose to the right (+x), centred on its own origin. */
const PLANE =
  "M22 0C22-1.8 20-2.6 17-2.6H5L-5-19H-10L-4.5-2.6H-14L-18-8.5H-21L-19.5 0L-21 8.5H-18L-14 2.6H-4.5L-10 19H-5L5 2.6H17C20 2.6 22 1.8 22 0Z";

/**
 * The launch intro over a visit's first page: a plane flies from Cairo to the UAE and lands
 * on "Coming soon", then the intro lifts like the page-transition curtain. Server-rendered
 * so it is there at first paint, but hidden unless the head script (src/lib/intro.ts) asks
 * for it; that script also runs the skip button, so the intro needs no React of its own.
 */
export function LaunchIntro({ content }: { content: SiteContent["launchIntro"] }) {
  return (
    <div className={styles.intro} data-launch-intro="" data-lenis-prevent="">
      <div className={styles.bar}>
        <Logo variant="mark" className={styles.logo} />
        <button type="button" className={styles.skip} data-intro-skip="">
          {content.skip}
        </button>
      </div>

      <div className={styles.scene}>
        <div className={styles.map} aria-hidden="true">
          <svg viewBox="0 0 1000 320" focusable="false">
            <defs>
              <mask id="launch-intro-trail">
                <path d={ROUTE} className={styles.reveal} pathLength={1} />
              </mask>
              <radialGradient id="launch-intro-glow">
                <stop offset="0" stopColor="#3c69f1" stopOpacity="0.55" />
                <stop offset="1" stopColor="#3c69f1" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle className={styles.glow} cx={TO.x} cy={TO.y} r="110" fill="url(#launch-intro-glow)" />
            <path d={ROUTE} className={styles.route} />
            <path d={ROUTE} className={styles.trail} mask="url(#launch-intro-trail)" />

            <g className={styles.origin}>
              <circle cx={FROM.x} cy={FROM.y} r="15" className={styles.ring} />
              <circle cx={FROM.x} cy={FROM.y} r="6" />
            </g>

            <circle cx={TO.x} cy={TO.y} r="15" className={styles.target} />
            <circle cx={TO.x} cy={TO.y} r="8" className={styles.pulse} />
            <circle cx={TO.x} cy={TO.y} r="8" className={styles.pulse} style={{ "--i": 1 } as CSSProperties} />
            <circle cx={TO.x} cy={TO.y} r="8" className={styles.pin} />

            <g className={styles.flight}>
              <g transform="translate(500 60) scale(1.4)">
                <g className={styles.plane}>
                  <path d={PLANE} />
                </g>
              </g>
            </g>
          </svg>
          <span className={styles.city} data-city="from">
            {content.from}
          </span>
          <span className={styles.city} data-city="to">
            {content.to}
          </span>
        </div>

        <p className={styles.message}>
          <span className={styles.eyebrow}>{content.eyebrow}</span>
          <span className={styles.title}>{content.title}</span>
          <span className={styles.place}>{content.place}</span>
        </p>
      </div>
    </div>
  );
}
