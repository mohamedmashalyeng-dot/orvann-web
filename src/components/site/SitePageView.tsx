import type { Metadata } from "next";
import { getContent, type Locale } from "@/content";
import { keyPath, sitePage, type SitePage } from "@/content/site-pages";
import { pageMetadata } from "@/lib/metadata";
import { SiteShell } from "./SiteShell";

/** A site page's metadata: its search title and description, canonical URL and alternates. */
export function sitePageMetadata(locale: Locale, key: string): Metadata {
  const { title, description } = sitePage(locale, key);
  return pageMetadata(getContent(locale), { title, description }, keyPath(key));
}

/** A site page whose content is all in its HTML file: the frame, then its <main>. */
export function SitePageView({ locale, page }: { locale: Locale; page: SitePage }) {
  return (
    <SiteShell locale={locale} kind={page.kind} pageKey={page.key}>
      <main id="main" className={page.mainClass || undefined} dangerouslySetInnerHTML={{ __html: page.html }} />
    </SiteShell>
  );
}

/** Shorthand for a page route: the page `key` in the language of the route. */
export function renderSitePage(locale: Locale, key: string) {
  return <SitePageView locale={locale} page={sitePage(locale, key)} />;
}
