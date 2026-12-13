import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contentFor } from "@/content/server";
import { projectSlugs } from "@/content/site-pages";
import { renderSitePage, sitePageMetadata } from "@/components/site/SitePageView";

type Props = { params: Promise<{ lang: string; slug: string }> };

// The case studies are fixed; any other slug under /our-projects/ is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

async function pageKey(params: Props["params"]) {
  const { slug } = await params;
  if (!projectSlugs.includes(slug)) notFound();
  return `our-projects/${slug}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await contentFor(params);
  return sitePageMetadata(locale, await pageKey(params));
}

/**
 * A case study: its banner (the project's picture, the solution it belongs to and
 * "Case study / <project>"), then the story in chapters and the project's pictures.
 */
export default async function CaseStudyPage({ params }: Props) {
  const { locale } = await contentFor(params);
  return renderSitePage(locale, await pageKey(params));
}
