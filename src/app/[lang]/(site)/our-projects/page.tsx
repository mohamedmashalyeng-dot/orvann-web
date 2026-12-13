import type { Metadata } from "next";
import { contentFor, type LangParams } from "@/content/server";
import { renderSitePage, sitePageMetadata } from "@/components/site/SitePageView";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale } = await contentFor(params);
  return sitePageMetadata(locale, "our-projects");
}

/** Our Work: the case studies, as on ORVANN's reference site (src/content/pages/<lang>/our-projects.html). */
export default async function WorkPage({ params }: LangParams) {
  const { locale } = await contentFor(params);
  return renderSitePage(locale, "our-projects");
}
