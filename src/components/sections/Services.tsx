import { localePath, serviceIds, servicePath, serviceTopics, type Locale, type SiteContent } from "@/content";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";
import { withDot } from "@/components/ui/Dot";
import { ServicePanels } from "./ServicePanels";
import styles from "./Services.module.css";

type Props = {
  services: SiteContent["services"];
  locale: Locale;
  /** The buttons under a solution: to its own page ("Explore the service") and to the form. */
  exploreLabel: string;
  discussLabel: string;
};

/**
 * ORVANN's integrated solutions, after ORVANN's mockups of 1 Dec 2026: a short heading, the
 * nine solutions chosen one at a time (ServicePanels), then how the work runs, its steps in
 * one row.
 */
export function Services({ services, locale, exploreLabel, discussLabel }: Props) {
  // The homepage lists the solutions in their fixed order, so each opens its own page, and
  // the form with its own topic chosen (as on that page).
  const items = services.items.map((item, index) => ({
    title: item.title,
    text: item.text,
    image: item.image,
    href: localePath(locale, servicePath(serviceIds[index])),
    discussHref: `${localePath(locale, "/contact-us/")}?need=${serviceTopics[serviceIds[index]]}#project-form`,
  }));

  return (
    <section id="services" className="tone-base section" aria-labelledby="services-title">
      <div className="container">
        <Reveal as="header" className={styles.head}>
          <p className={styles.label} data-reveal="">
            {services.label}
          </p>
          <h2 id="services-title" className={cn("type-h2", styles.title)} data-reveal="">
            {withDot(services.title)}
          </h2>
          <div className={styles.intro} data-reveal="">
            {services.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className={styles.hint} data-reveal="">
            {services.hint}
          </p>
        </Reveal>

        <Reveal>
          <div data-reveal="">
            <ServicePanels
              items={items}
              labels={{ discuss: discussLabel, explore: exploreLabel, caption: services.imageCaption }}
            />
          </div>
        </Reveal>

        <Reveal className={styles.process}>
          <h3 className={cn("type-label", styles.processLabel)} data-reveal="">
            {services.process.label}
          </h3>
          <ol className={styles.steps}>
            {services.process.steps.map((step, index) => (
              <li key={step} className={styles.step} data-reveal="">
                <span className={styles.stepHead} aria-hidden="true">
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                  {index < services.process.steps.length - 1 && <ArrowIcon className={styles.stepArrow} />}
                </span>
                <span className={styles.stepText}>{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
