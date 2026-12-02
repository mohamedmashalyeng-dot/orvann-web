"use client";

import { Fragment, useId, useState, type CSSProperties } from "react";
import Image from "next/image";
import type { ImageAsset } from "@/content";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./ServicePanels.module.css";

type Item = {
  title: string;
  text: string;
  image: ImageAsset;
  /** The solution's own page. */
  href: string;
  /** The contact form, with this solution's topic chosen. */
  discussHref: string;
};

type Labels = { discuss: string; explore: string; caption: string };

/** The last index in an item's row, for a grid of `columns` boxes. */
const rowEnd = (index: number, columns: number, count: number) =>
  Math.min(Math.floor(index / columns) * columns + columns - 1, count - 1);

/**
 * ORVANN's solutions, one chosen at a time (click, tap, Enter or Space). Each heading holds a
 * button (aria-expanded) and is followed by its details; only the chosen one's are shown.
 *
 * Desktop: the solutions run down one side as a numbered list and the chosen one's picture,
 * text and buttons fill the other. Below desktop: the solutions are a grid of boxes (three
 * across, two on the narrowest phones) and the details open full width under the chosen
 * box's row. The markup is the same; CSS places it: each item carries its list row and,
 * for the grid, the order of its box and of its details (after the last box of its row).
 */
export function ServicePanels({ items, labels }: { items: Item[]; labels: Labels }) {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div className={styles.grid}>
      {items.map((item, index) => {
        const open = index === active;
        const triggerId = `${id}-trigger-${index}`;
        const detailId = `${id}-detail-${index}`;
        const place = {
          "--row": index + 1,
          "--box": index * 2,
          "--after-2": rowEnd(index, 2, items.length) * 2 + 1,
          "--after-3": rowEnd(index, 3, items.length) * 2 + 1,
        } as CSSProperties;

        return (
          <Fragment key={item.title}>
            <h3 className={cn("type-h3", styles.item)} style={place} data-open={open ? "" : undefined}>
              <button
                type="button"
                id={triggerId}
                className={styles.trigger}
                aria-expanded={open}
                aria-controls={detailId}
                onClick={() => setActive(index)}
              >
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.name}>{item.title}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>

            <div
              id={detailId}
              role="region"
              aria-labelledby={triggerId}
              className={styles.detail}
              style={place}
              hidden={!open}
            >
              <figure className={styles.figure}>
                <div className={styles.media}>
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 90rem) 760px, (min-width: 64em) 55vw, (min-width: 40em) 46vw, 92vw"
                    className={styles.image}
                  />
                </div>
                <figcaption className={styles.caption}>{labels.caption}</figcaption>
              </figure>

              <div className={styles.copy}>
                <p className={styles.title}>{item.title}</p>
                <p className={styles.text}>{item.text}</p>
                <div className={styles.actions}>
                  <ButtonLink href={item.discussHref}>{labels.discuss}</ButtonLink>
                  <ButtonLink href={item.href} variant="secondary" className={styles.outline}>
                    {labels.explore}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
