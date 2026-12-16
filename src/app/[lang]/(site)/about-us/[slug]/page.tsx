import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent, type SiteContent } from "@/content";
import { contentFor } from "@/content/server";
import { pageMetadata } from "@/lib/metadata";
import { isPublishedPublication } from "@/config/site";
import { SiteShell } from "@/components/site/SiteShell";
import { TitleText } from "@/components/site/TitleText";

type Props = { params: Promise<{ lang: string; slug: string }> };

// The publications are fixed; any other slug under /about-us/ is a 404, and so is an archived
// one (src/config/site.ts), which is not built.
export const dynamicParams = false;

export function generateStaticParams() {
  return getContent()
    .pages.publications.filter((publication) => isPublishedPublication(publication.slug))
    .map((publication) => ({ slug: publication.slug }));
}

const findPublication = (content: SiteContent, slug: string) =>
  isPublishedPublication(slug) ? content.pages.publications.find((item) => item.slug === slug) : undefined;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = await contentFor(params);
  const publication = findPublication(content, (await params).slug);
  if (!publication) return {};
  return pageMetadata(content, publication.meta, `/about-us/${publication.slug}/`);
}

/** A publication (company profile, catalogues) shown as its Heyzine flipbook, under a banner. */
export default async function PublicationPage({ params }: Props) {
  const content = await contentFor(params);
  const publication = findPublication(content, (await params).slug);
  if (!publication) notFound();

  return (
    <SiteShell locale={content.locale} kind="rest" pageKey={`about-us/${publication.slug}`}>
      <main id="main">
        <section className="rest-hero rest-hero--contact" aria-labelledby="page-title">
          <div className="wrap">
            <div className="rest-hero-copy">
              <p className="eyebrow">{publication.intro.label}</p>
              <h1 id="page-title">
                <TitleText>{publication.intro.title}</TitleText>
              </h1>
              {publication.intro.lede && <p>{publication.intro.lede}</p>}
              <div className="actions">
                <a className="button lime" href={publication.flipbookUrl} target="_blank" rel="noopener noreferrer">
                  {content.pages.publicationLink}
                  <span className="visually-hidden"> {content.a11y.newTab}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="rest-section">
          <div className="wrap">
            <div className="publication-frame">
              <iframe
                src={publication.flipbookUrl}
                title={publication.frameTitle}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
