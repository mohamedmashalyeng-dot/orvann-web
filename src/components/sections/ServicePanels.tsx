"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "@/components/ui/Icons";
import styles from "./ServicePanels.module.css";

type Item = { title: string; tagline?: string; text: string; href: string };

/**
 * ORVANN's solutions side by side as panels, one open at a time. Choosing a panel (click,
 * tap, Enter or Space) opens it wide and folds the others into narrow strips beside it;
 * below desktop the same panels stack as an accordion. Each heading holds a button
 * (aria-expanded); a closed panel's text is inert, so only the open one is read or tabbed.
 */
export function ServicePanels({ items, exploreLabel }: { items: Item[]; exploreLabel: string }) {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <ol className={styles.panels}>
      {items.map((item, index) => {
        const open = index === active;
        const number = String(index + 1).padStart(2, "0");
        return (
          <li key={item.title} className={styles.panel} data-open={open ? "" : undefined} data-reveal="">
            <h3 className={cn("type-h3", styles.heading)}>
              <button
                type="button"
                id={`${id}-tab-${index}`}
                className={styles.trigger}
                aria-expanded={open}
                aria-controls={`${id}-body-${index}`}
                onClick={() => setActive(index)}
              >
                <span className={styles.number} aria-hidden="true">
                  {number}
                </span>
                <span className={styles.name}>{item.title}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div className={styles.bodyWrap}>
              <div
                id={`${id}-body-${index}`}
                role="region"
                aria-labelledby={`${id}-tab-${index}`}
                className={styles.body}
                inert={!open}
              >
                <div className={styles.bodyInner}>
                  {item.tagline && <p className={styles.tagline}>{item.tagline}</p>}
                  <p className={styles.text}>{item.text}</p>
                  <Link href={item.href} className={styles.link}>
                    {exploreLabel}
                    <ArrowIcon className={styles.linkIcon} />
                  </Link>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
