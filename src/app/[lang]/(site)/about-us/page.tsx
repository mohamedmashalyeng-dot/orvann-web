import type { Metadata } from "next";
import { contentFor, type LangParams } from "@/content/server";
import { renderSitePage, sitePageMetadata } from "@/components/site/SitePageView";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale } = await contentFor(params);
  return sitePageMetadata(locale, "about-us");
}

/** About ORVANN, as on ORVANN's reference site (src/content/pages/<lang>/about-us.html). */
export default async function AboutPage({ params }: LangParams) {
  const { locale } = await contentFor(params);
  return renderSitePage(locale, "about-us");
}
