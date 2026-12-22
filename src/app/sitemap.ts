import type { MetadataRoute } from "next";
import { getContent, localePath } from "@/content";
import { projectSlugs, serviceSlugs } from "@/content/site-pages";
import { flags, isPublishedPublication, publishedLocales, siteUrl } from "@/config/site";

// Written to a file at build time (static export).
export const dynamic = "force-static";

/**
 * Every real, indexable route in each published language (with trailing slashes, as
 * next.config.ts serves them), leaving out Our Work while it is hidden (its own page, or all
 * of it) and any archived publication. Each entry lists its other-language versions as
 * hreflang alternates.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const content = getContent();
  const lastModified = new Date();
  const pages: [path: string, priority: number][] = [
    ["/", 1],
    ["/services/", 0.9],
    ...serviceSlugs.map((slug): [string, number] => [`/services/${slug}/`, 0.8]),
    ...(flags.showWork && flags.showWorkPage ? [["/our-projects/", 0.9] as [string, number]] : []),
    ...(flags.showWork ? projectSlugs.map((slug): [string, number] => [`/our-projects/${slug}/`, 0.7]) : []),
    ["/about-us/", 0.8],
    ...content.pages.publications
      .filter((publication) => isPublishedPublication(publication.slug))
      .map((publication): [string, number] => [`/about-us/${publication.slug}/`, 0.4]),
    ["/careers/", 0.6],
    ["/contact-us/", 0.8],
    ["/privacy-policy/", 0.2],
  ];

  return pages.flatMap(([path, priority]) => {
    const languages = Object.fromEntries(
      publishedLocales.map((locale) => [locale, `${siteUrl}${localePath(locale, path)}`]),
    );
    return publishedLocales.map((locale) => ({
      url: `${siteUrl}${localePath(locale, path)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
