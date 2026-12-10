import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { localePath, servicePath, serviceTopics } from "@/content";
import { contentFor, type LangParams } from "@/content/server";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { ArrowIcon } from "@/components/ui/Icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { PageIntro } from "@/components/page/PageIntro";
import { CtaBand } from "@/components/page/CtaBand";
import { DirectionPhoto } from "@/components/visuals/DirectionPhoto";
import styles from "./page.module.css";
import { withDot } from "@/components/ui/Dot";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const content = await contentFor(params);
  return pageMetadata(content, content.pages.services.meta, "/services/");
}

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Integrated Solutions, laid out as ORVANN's identity refinement (Dec 2026): the intro, the
 * nine solutions as cards (picture, name, short line, a link to its page and a fold with its
 * overview), then how the solutions work together.
 */
export default async function ServicesPage({ params }: LangParams) {
  const content = await contentFor(params);
  const page = content.pages.services;
  const { locale, serviceNames } = content;

  return (
    <>
      <PageIntro
        intro={page.intro}
        visual={<DirectionPhoto photo="curve" priority className={styles.introPhoto} sizes="(min-width: 64em) 40vw, 92vw" />}
      >
        <ButtonLink href={page.explore.href} icon="arrow" className={styles.downButton}>
          {page.explore.label}
        </ButtonLink>
      </PageIntro>

      {/* The nine solutions. Each card's id is the solution id, so older links to an anchor
          still land on it. */}
      <section id="solutions" className={cn("tone-alt section", styles.solutions)} aria-labelledby="solutions-title">
        <div className="container">
          <div className={styles.split}>
            <Reveal className={styles.splitHead}>
              <h2 id="solutions-title" className="type-h2" data-reveal="">
                {withDot(page.listTitle)}
              </h2>
            </Reveal>
            <Reveal className={styles.splitBody}>
              <p className="type-lede" data-reveal="">
                {page.listIntro}
              </p>
            </Reveal>
          </div>

          <Reveal>
            <ol className={styles.grid}>
              {page.families.map((family, index) => {
                const image = content.services.items[index]?.image;
                const href = localePath(locale, servicePath(family.id));
                return (
                  <li key={family.id} id={family.id} className={styles.card} data-reveal="">
                    {image && (
                      <Link href={href} className={styles.media} tabIndex={-1} aria-hidden="true">
                        <Image
                          src={image.src}
                          alt=""
                          aria-hidden="true"
                          width={image.width}
                          height={image.height}
                          sizes="(min-width: 64em) 30vw, (min-width: 40em) 46vw, 92vw"
                          className={styles.image}
                        />
                        <span className={styles.number}>{pad(index + 1)}</span>
                      </Link>
                    )}
                    <div className={styles.cardBody}>
                      <h3 className={cn("type-h3", styles.cardTitle)}>
                        <Link href={href} className={styles.titleLink}>
                          {serviceNames[family.id]}
                        </Link>
                      </h3>
                      <p className={styles.tagline}>{family.tagline}</p>
                      <Link href={href} className={styles.exploreLink}>
                        {page.exploreService}
                        <span className="visually-hidden">: {serviceNames[family.id]}</span>
                        <ArrowIcon className={styles.exploreIcon} />
                      </Link>
                    </div>
                    <details className={styles.overview}>
                      <summary className={styles.overviewToggle}>
                        {page.overview}
                        <span className="visually-hidden">: {serviceNames[family.id]}</span>
                        <span className={styles.plus} aria-hidden="true" />
                      </summary>
                      <div className={styles.overviewBody}>
                        <p>{family.text}</p>
                        <Link
                          href={`${localePath(locale, "/contact-us/")}?need=${serviceTopics[family.id]}#project-form`}
                          className={styles.discussLink}
                        >
                          {page.discuss.label}
                          <ArrowIcon className={styles.exploreIcon} />
                        </Link>
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* When solutions work together. */}
      <section className="section" aria-labelledby="together-title">
        <div className={cn("container", styles.split)}>
          <Reveal className={styles.splitHead}>
            <h2 id="together-title" className="type-h2" data-reveal="">
              {withDot(page.together.title)}
            </h2>
          </Reveal>
          <Reveal className={styles.splitBody}>
            {page.together.paragraphs.map((paragraph) => (
              <p key={paragraph} className="type-lede" data-reveal="">
                {paragraph}
              </p>
            ))}
            <p className={styles.closing} data-reveal="">
              {page.together.closing}
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand cta={content.pages.cta} />
    </>
  );
}
