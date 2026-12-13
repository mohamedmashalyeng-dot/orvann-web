import type { Metadata } from "next";
import { contentFor, type LangParams } from "@/content/server";
import { renderSitePage, sitePageMetadata } from "@/components/site/SitePageView";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale } = await contentFor(params);
  return sitePageMetadata(locale, "privacy-policy");
}

/** The privacy policy, as on ORVANN's reference site (src/content/pages/<lang>/privacy-policy.html). */
export default async function PrivacyPage({ params }: LangParams) {
  const { locale } = await contentFor(params);
  return renderSitePage(locale, "privacy-policy");
}
