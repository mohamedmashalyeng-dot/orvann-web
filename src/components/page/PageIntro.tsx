import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { PageIntro as PageIntroContent } from "@/content";
import { cn } from "@/lib/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { withDot } from "@/components/ui/Dot";
import styles from "./PageIntro.module.css";

type Props = {
  intro: PageIntroContent;
  /** Extra content under the lede (buttons, meta). */
  children?: ReactNode;
  /** Content beside the title on desktop only (e.g. an index of the page). */
  aside?: ReactNode;
  /** Decorative illustration: beside the title on desktop, under the intro on smaller screens. */
  visual?: ReactNode;
  /** Classes for the illustration's frame, for a page that places it differently. */
  visualClassName?: string;
  className?: string;
};

/**
 * Opening block for inner pages. The title's words rise out of their own masks with a
 * CSS entrance (it paints on the first frame, and plays as a transition curtain lifts).
 */
export function PageIntro({ intro, children, aside, visual, visualClassName, className }: Props) {
  return (
    <section className={cn("tone-base", styles.intro, className)} aria-labelledby="page-title">
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={cn("container", styles.inner)}>
        <SectionLabel data-enter="meta" style={{ "--i": 0 } as CSSProperties}>
          {intro.label}
        </SectionLabel>
        <PageTitle title={intro.title} />
        <div className={styles.foot}>
          {intro.lede && (
            <p className="type-lede" data-enter="lede">
              {intro.lede}
            </p>
          )}
          {intro.body?.map((paragraph) => (
            <p key={paragraph} className="type-lede" data-enter="lede">
              {paragraph}
            </p>
          ))}
          {children && (
            <div className={styles.extra} data-enter="action">
              {children}
            </div>
          )}
        </div>
        {aside && <div className={styles.aside}>{aside}</div>}
        {visual && (
          <div className={cn(styles.visual, visualClassName)} aria-hidden="true">
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}

/** A page's title (#page-title), its words rising out of their own masks. */
export function PageTitle({ title, className }: { title: string; className?: string }) {
  const words = title.split(" ");

  return (
    <h1 id="page-title" className={cn("type-display", styles.title, className)}>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span className={styles.word}>
            <span className={styles.wordInner} data-enter="word" style={{ "--i": index } as CSSProperties}>
              {index === words.length - 1 ? withDot(word) : word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </h1>
  );
}
