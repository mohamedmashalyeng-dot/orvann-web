import { localePath, serviceIds, servicePath, type Locale, type SiteContent } from "@/content";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "@/components/ui/Icons";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { withDot } from "@/components/ui/Dot";
import { ServicePanels } from "./ServicePanels";
import styles from "./Services.module.css";

type Props = {
  services: SiteContent["services"];
  locale: Locale;
  /** The button to a solution's own page ("Explore the service"). */
  exploreLabel: string;
};

/**
 * ORVANN's integrated solutions: a one-line title and a short introduction, the nine
 * solutions as panels side by side (one open at a time), then how the work runs, its
 * steps in one row.
 */
export function Services({ services, locale, exploreLabel }: Props) {
  // The homepage lists the solutions in their fixed order, so each opens its own page.
  const items = services.items.map((item, index) => ({
    ...item,
    href: localePath(locale, servicePath(serviceIds[index])),
  }));

  return (
    <section id="services" className="tone-alt section" aria-labelledby="services-title">
      <div className="container">
        <Reveal as="header" className={styles.head}>
          <SectionLabel data-reveal="">{services.label}</SectionLabel>
          <h2 id="services-title" className={cn("type-h2", styles.title)} data-reveal="">
            {withDot(services.title)}
          </h2>
          <p className={cn("type-lede", styles.intro)} data-reveal="">
            {services.paragraphs.join(" ")}
          </p>
        </Reveal>

        <Reveal>
          <ServicePanels items={items} exploreLabel={exploreLabel} />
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
