import Image from "next/image";
import { localePath, serviceIds, servicePath, serviceTopics, type Locale, type SiteContent } from "@/content";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";
import { withDot } from "@/components/ui/Dot";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./Services.module.css";

type Props = {
  services: SiteContent["services"];
  locale: Locale;
  /** The buttons under a solution: to its own page ("Explore the service") and to the form. */
  exploreLabel: string;
  discussLabel: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * ORVANN's integrated solutions on the homepage, laid out as ORVANN's identity refinement
 * (Dec 2026): on desktop the heading and how the work runs (four numbered steps) hold the
 * start column while the nine solutions run down the other as an index, each with its
 * picture. A solution opens in place to its text and its two buttons. Native <details>
 * sharing one name, so only one is open at a time and it works without JavaScript.
 */
export function Services({ services, locale, exploreLabel, discussLabel }: Props) {
  // Each solution opens its own page, and the form with its own topic chosen.
  const items = services.items.map((item, index) => ({
    title: item.title,
    text: item.text,
    image: item.image,
    href: localePath(locale, servicePath(serviceIds[index])),
    discussHref: `${localePath(locale, "/contact-us/")}?need=${serviceTopics[serviceIds[index]]}#project-form`,
  }));

  return (
    <section id="services" className={cn("tone-alt section", styles.section)} aria-labelledby="services-title">
      <div className={cn("container", styles.layout)}>
        <div className={styles.aside}>
          <Reveal as="header" className={styles.head}>
            <p className={styles.label} data-reveal="">
              {services.label}
            </p>
            <h2 id="services-title" className={cn("type-h2", styles.title)} data-reveal="">
              {withDot(services.title)}
            </h2>
            {services.intro.map((paragraph) => (
              <p key={paragraph} className={styles.intro} data-reveal="">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal className={styles.process}>
            <h3 className={styles.processLabel} data-reveal="">
              {services.process.label}
            </h3>
            <ol className={styles.steps}>
              {services.process.steps.map((step, index) => (
                <li key={step} className={styles.step} data-reveal="">
                  <span className={styles.stepNumber} aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <span className={styles.stepText}>{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className={styles.index}>
          {items.map((item, index) => (
            <details key={item.title} name="home-services" className={styles.item} open={index === 0} data-reveal="">
              <summary className={styles.summary}>
                <span className={styles.thumb}>
                  <Image src={item.image.src} alt="" aria-hidden="true" width={item.image.width} height={item.image.height} sizes="7rem" />
                </span>
                <span className={styles.number} aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <h3 className={styles.name}>{item.title}</h3>
                <span className={styles.plus} aria-hidden="true" />
              </summary>
              <div className={styles.body}>
                <p className={styles.text}>{item.text}</p>
                <div className={styles.actions}>
                  <ButtonLink href={item.href} size="sm" icon="arrow">
                    {exploreLabel}
                    <span className="visually-hidden">: {item.title}</span>
                  </ButtonLink>
                  <ButtonLink href={item.discussHref} size="sm" variant="secondary">
                    {discussLabel}
                  </ButtonLink>
                </div>
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
