import { Fragment, type CSSProperties } from "react";
import type { Link, SiteContent } from "@/content";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StarButton } from "@/components/ui/StarButton";
import { BlurText, wordCount } from "@/components/motion/BlurText";
import { DirectionPhoto } from "@/components/visuals/DirectionPhoto";
import { HeroRays } from "./HeroRays";
import { HeroStage } from "./HeroStage";
import { HeroFlight } from "./HeroFlight";
import styles from "./Hero.module.css";

/** Sets the stagger index read by the entrance keyframes (see globals.css). */
const stagger = (index: number) => ({ "--i": index }) as CSSProperties;

type Props = {
  hero: SiteContent["hero"];
  announcement: string;
  /** The primary call to action (Let's Talk). */
  primary: Link;
  /** Explore Our Work; left out while Our Work is hidden. */
  secondary?: Link;
};

/**
 * data-enter marks the CSS entrance sequence: the headline's words come into focus one
 * after another (Blur Text), then the rest follows. Behind it, Light Rays; around the
 * primary call to action, Star Border. Pointer depth and scroll live in HeroStage.
 */
export function Hero({ hero, announcement, primary, secondary }: Props) {
  // Each line's words continue the stagger from the line before.
  const starts = hero.headline.map((_, index) =>
    hero.headline.slice(0, index).reduce((total, line) => total + wordCount(line), 0),
  );

  return (
    <HeroStage className={cn("tone-base", styles.hero)} aria-labelledby="hero-title">
      <HeroRays className={styles.rays} />
      <HeroFlight message={announcement} />
      <div className={cn("container", styles.inner)}>
        <div className={styles.composition}>
          {hero.label && (
            <p className={cn("type-label", styles.label)} data-enter="lede">
              {hero.label}
            </p>
          )}

          <h1 id="hero-title" className={cn("type-display", styles.title)}>
            {hero.headline.map((line, index) => (
              <Fragment key={index}>
                <span className={styles.line}>
                  <BlurText line={line} start={starts[index]} />
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          {hero.subheadline && (
            <p className={cn("type-h3", styles.subheadline)} data-enter="lede">
              {hero.subheadline}
            </p>
          )}

          <div className={styles.lede} data-enter="lede">
            {hero.paragraphs.map((paragraph) => (
              <p key={paragraph} className="type-lede">
                {paragraph}
              </p>
            ))}
          </div>

          <div className={styles.actions}>
            <StarButton data-enter="action" style={stagger(0)}>
              <ButtonLink href={primary.href} icon="arrow">
                {primary.label}
              </ButtonLink>
            </StarButton>
            {secondary && (
              <ButtonLink href={secondary.href} variant="secondary" data-enter="action" style={stagger(1)}>
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </div>

        {/* The spiral staircase from ORVANN's website update report (Dec 2026). */}
        <div className={styles.visual} data-hero-graphic="">
          <DirectionPhoto photo="spiral" priority className={styles.photo} sizes="(min-width: 64em) 40vw, 92vw" />
        </div>
      </div>
    </HeroStage>
  );
}
