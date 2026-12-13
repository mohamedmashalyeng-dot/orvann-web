import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { localePath, type Locale } from "@/content";
import { contentFor } from "@/content/server";
import { keyPath, serviceSlugs, sitePage } from "@/content/site-pages";
import { site, siteUrl } from "@/config/site";
import { SitePageView, sitePageMetadata } from "@/components/site/SitePageView";

type Props = { params: Promise<{ lang: string; service: string }> };

// The nine solutions are fixed; any other slug under /services/ is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }));
}

async function pageKey(params: Props["params"]) {
  const { service } = await params;
  if (!serviceSlugs.includes(service)) notFound();
  return `services/${service}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await contentFor(params);
  return sitePageMetadata(locale, await pageKey(params));
}

function serviceJsonLd(locale: Locale, key: string, name: string, description: string) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: `${siteUrl}${localePath(locale, keyPath(key))}`,
    provider: { "@type": "Organization", name: site.name, url: `${siteUrl}${localePath(locale, "/")}` },
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** A solution's page: its banner, what it offers, a case study from it and its call to action. */
export default async function ServicePage({ params }: Props) {
  const { locale } = await contentFor(params);
  const key = await pageKey(params);
  const page = sitePage(locale, key);
  // The solution's name is the banner's label (.service-poster-label).
  const name = page.html.match(/class="[^"]*service-poster-label[^"]*">([^<]+)</)?.[1].trim() ?? page.title;
  return (
    <>
      <SitePageView locale={locale} page={page} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceJsonLd(locale, key, name.replace(/&amp;/g, "&"), page.description) }}
      />
    </>
  );
}
