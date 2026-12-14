import type { Metadata } from "next";
import { lang } from "next/root-params";
import { getContent, isLocale, localePath } from "@/content";
import { site } from "@/config/site";
import { SiteShell } from "@/components/site/SiteShell";
import { TitleText } from "@/components/site/TitleText";
import "@/styles/site";

/** not-found receives no params; the language comes from the root segment instead. */
async function localizedContent() {
  const locale = await lang();
  return getContent(isLocale(locale) ? locale : undefined);
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await localizedContent();
  return {
    title: `${content.notFound.title} | ${content.meta.siteName}`,
    robots: { index: false, follow: true },
  };
}

/** The 404 page: the site's frame with a banner that says the page is missing. */
export default async function NotFound() {
  const content = await localizedContent();
  const copy = content.notFound;

  return (
    <SiteShell locale={content.locale} kind="rest" pageKey="404">
      <main id="main">
        <section className="rest-hero rest-hero--contact" aria-labelledby="page-title">
          <div className="wrap">
            <div className="rest-hero-copy">
              <p className="eyebrow">{copy.label}</p>
              <h1 id="page-title">
                <TitleText>{copy.title}</TitleText>
              </h1>
              <p>{copy.text}</p>
              <div className="actions">
                <a className="button lime" href={localePath(content.locale, "/")}>
                  {copy.home}
                </a>
                <a className="button glass" href={`mailto:${site.email}`}>
                  {copy.contact}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
