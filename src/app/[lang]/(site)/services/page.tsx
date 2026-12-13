import type { Metadata } from "next";
import { contentFor, type LangParams } from "@/content/server";
import { renderSitePage, sitePageMetadata } from "@/components/site/SitePageView";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale } = await contentFor(params);
  return sitePageMetadata(locale, "services");
}

/** The integrated solutions, as on ORVANN's reference site (src/content/pages/<lang>/services.html). */
export default async function SolutionsPage({ params }: LangParams) {
  const { locale } = await contentFor(params);
  return renderSitePage(locale, "services");
}
