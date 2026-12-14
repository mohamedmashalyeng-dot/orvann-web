import type { Metadata } from "next";
import { localePath, type Locale } from "@/content";
import { contentFor, type LangParams } from "@/content/server";
import { sitePage } from "@/content/site-pages";
import { site, siteUrl } from "@/config/site";
import { SitePageView, sitePageMetadata } from "@/components/site/SitePageView";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale } = await contentFor(params);
  return sitePageMetadata(locale, "/");
}

/** Verified facts about ORVANN for search engines (no ratings, staff counts or dates). */
function organizationJsonLd(locale: Locale) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: `${siteUrl}${localePath(locale, "/")}`,
    logo: `${siteUrl}${site.logoPath}`,
    email: site.email,
    telephone: site.phone.href.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressCountry: site.address.countryCode,
    },
    sameAs: site.social.filter((profile) => profile.href).map((profile) => profile.href),
  };
  // Escape "<" so the JSON can never close the script element.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** The homepage, as on ORVANN's reference site. */
export default async function HomePage({ params }: LangParams) {
  const { locale } = await contentFor(params);
  return (
    <>
      <SitePageView locale={locale} page={sitePage(locale, "/")} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationJsonLd(locale) }} />
    </>
  );
}
