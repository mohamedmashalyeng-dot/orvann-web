import Link from "next/link";
import type { Metadata } from "next";
import { localePath, serviceIds, servicePath } from "@/content";
import { contentFor, type LangParams } from "@/content/server";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { ArrowIcon } from "@/components/ui/Icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { VisionMission } from "@/components/sections/VisionMission";
import { DirectionPhoto } from "@/components/visuals/DirectionPhoto";
import { PageIntro } from "@/components/page/PageIntro";
import { CtaBand } from "@/components/page/CtaBand";
import styles from "./page.module.css";
import { withDot } from "@/components/ui/Dot";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const content = await contentFor(params);
  return pageMetadata(content, content.pages.about.meta, "/about-us/");
}

const pad = (value: number) => String(value).padStart(2, "0");

export default async function AboutPage({ params }: LangParams) {
  const content = await contentFor(params);
  const page = content.pages.about;
  const { serviceNames } = content;
  const [approachLead, ...approachRest] = page.approach.paragraphs;
  const [valueLead, ...valueRest] = page.value.paragraphs;

  return (
    <>
      <PageIntro
        intro={page.intro}
        visual={<DirectionPhoto photo="egyptUae" priority className={styles.introPhoto} sizes="(min-width: 64em) 40vw, 92vw" />}
        visualClassName={styles.introVisual}
      >
        <ButtonLink href={page.howWeWork.href} variant="secondary" icon="arrow" className={styles.downButton}>
          {page.howWeWork.label}
        </ButtonLink>
      </PageIntro>

      {/* How ORVANN works, laid out as ORVANN's identity refinement (Dec 2026): the two lines
          that open it beside a picture, then where we start and where the value lies, as two
          cards side by side. */}
      <section id="about-approach" className="tone-alt section" aria-labelledby="approach-title">
        <div className="container">
          <div className={styles.statementRow}>
            <Reveal className={styles.statement}>
              <p className={styles.statementLead} data-reveal="">
                {page.statement[0]}
              </p>
              {page.statement.slice(1).map((paragraph) => (
                <p key={paragraph} className="type-lede" data-reveal="">
                  {paragraph}
                </p>
              ))}
            </Reveal>
            <Reveal className={styles.statementArt}>
              <div data-reveal="">
                <DirectionPhoto photo="curve" className={styles.statementPhoto} sizes="(min-width: 64em) 40vw, 92vw" />
              </div>
            </Reveal>
          </div>

          <Reveal className={styles.cards}>
            <article className={styles.card} data-reveal="">
              <h2 id="approach-title" className={cn("type-h3", styles.cardTitle)}>
                {withDot(page.approach.title)}
              </h2>
              <p className={styles.cardLead}>{approachLead}</p>
              {approachRest.map((paragraph) => (
                <p key={paragraph} className={styles.cardText}>
                  {paragraph}
                </p>
              ))}
            </article>
            <article className={cn("tone-accent", styles.card, styles.cardAccent)} data-reveal="">
              <span className={styles.cardMonogram} aria-hidden="true" />
              <h2 id="value-title" className={cn("type-h3", styles.cardTitle)}>
                {withDot(page.value.title)}
              </h2>
              <p className={styles.cardLead}>{valueLead}</p>
              {valueRest.map((paragraph) => (
                <p key={paragraph} className={styles.cardText}>
                  {paragraph}
                </p>
              ))}
              <p className={styles.highlight}>{page.value.highlight}</p>
              {page.value.after.map((paragraph) => (
                <p key={paragraph} className={styles.cardText}>
                  {paragraph}
                </p>
              ))}
              <div className={styles.cardAction}>
                <ButtonLink href={page.value.cta.href} icon="arrow">
                  {page.value.cta.label}
                </ButtonLink>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <VisionMission vision={page.vision} mission={page.mission} tone="tone-accent" />

      {/* The expertise behind the solutions: the title beside the text, then a link to each
          solution's page, three across on desktop. */}
      <section className="section" aria-labelledby="expertise-title">
        <div className="container">
          <div className={styles.split}>
            <Reveal className={styles.splitHead}>
              <h2 id="expertise-title" className="type-h2" data-reveal="">
                {withDot(page.expertise.title)}
              </h2>
            </Reveal>
            <Reveal className={styles.splitBody}>
              {page.expertise.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-lede" data-reveal="">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
          <Reveal>
            <ol className={styles.capabilityLinks}>
              {serviceIds.map((id, index) => (
                <li key={id} data-reveal="">
                  <Link href={localePath(content.locale, servicePath(id))} className={styles.capabilityLink}>
                    <span className={cn("type-label", styles.number)} aria-hidden="true">
                      {pad(index + 1)}
                    </span>
                    <span className={styles.capabilityName}>{serviceNames[id]}</span>
                    <ArrowIcon className={styles.capabilityIcon} />
                  </Link>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Our commitments: the title beside them, two by two. */}
      <section className="tone-alt section" aria-labelledby="commitments-title">
        <div className={cn("container", styles.split)}>
          <Reveal className={styles.splitHead}>
            <h2 id="commitments-title" className="type-h2" data-reveal="">
              {withDot(page.commitments.title)}
            </h2>
          </Reveal>
          <Reveal className={styles.splitBody}>
            <ul className={styles.values}>
              {page.commitments.items.map((item, index) => (
                <li key={item.title} className={styles.value} data-reveal="">
                  <span className={cn("type-label", styles.number)} aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <h3 className={styles.valueTitle}>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand cta={page.closing} />
    </>
  );
}
