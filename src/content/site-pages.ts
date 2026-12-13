import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "@/content";
import { flags } from "@/config/site";
import manifest from "./pages/manifest.json";

/**
 * The site's pages, as built on ORVANN's reference site (Dec 2026): each page's content is the
 * HTML of its <main> in src/content/pages/<lang>/<key>.html, styled by src/styles/site. The
 * manifest names each page's kind (which page frame it sits in), its <main> class and its
 * search title and description. Read at build time only: every page is prerendered.
 */

/** The page frame: the homepage, the About and Solutions pages, and the rest. */
export type PageKind = "home" | "inner" | "rest";

export type ContactCopy = {
  formTitle: string;
  directTitle: string;
  links: { label: string; value: string; href: string }[];
};

type Entry = {
  kind: PageKind;
  mainClass: string;
  title: string;
  description: string;
  contact?: ContactCopy;
};

export type SitePage = Entry & { key: string; html: string };

const pages = manifest.pages as Record<Locale, Record<string, Entry>>;

/** The solution pages' slugs, in the order of the Solutions page. */
export const serviceSlugs: readonly string[] = manifest.services;
/** Every case study's slug, the two the Our Work page does not list included. */
export const projectSlugs: readonly string[] = manifest.projects;

/**
 * One page in one language. `key` is its English path without the slashes around it:
 * "/" for the homepage, "about-us", "services/e-commerce".
 */
export function sitePage(locale: Locale, key: string): SitePage {
  const entry = pages[locale][key];
  if (!entry) throw new Error(`No ${locale} page "${key}" in src/content/pages/manifest.json`);
  const file = join(process.cwd(), "src/content/pages", locale, `${key === "/" ? "home" : key}.html`);
  let html = readFileSync(file, "utf8");
  // While Our Work is hidden (flags.showWork), the solution pages drop their case studies,
  // the only links into it from the pages that are still built.
  if (!flags.showWork) html = withoutElement(html, '<div class="rest-section rest-service-examples">');
  return { ...entry, key, html: withHeadlineDots(html) };
}

/**
 * ORVANN's headlines close on a full stop in ORVANN blue ("STRATEGY THAT MOVES."): a page or
 * section title that ends on a full stop gets it as <span class="dot">. Titles without one
 * stay as they are.
 */
function withHeadlineDots(html: string) {
  return html.replace(/(<h[12]\b[^>]*>)([\s\S]*?)(<\/h[12]>)/g, (_, open: string, text: string, close: string) => {
    const trimmed = text.trimEnd();
    if (trimmed.endsWith("<span>.</span>")) {
      return open + trimmed.slice(0, -"<span>.</span>".length) + '<span class="dot">.</span>' + close;
    }
    if (trimmed.endsWith(".")) return open + trimmed.slice(0, -1) + '<span class="dot">.</span>' + close;
    return open + text + close;
  });
}

/** `html` without the <div> that opens with `openTag` (and everything in it), if it has one. */
function withoutElement(html: string, openTag: string) {
  const start = html.indexOf(openTag);
  if (start < 0) return html;
  const tags = /<div\b|<\/div>/g;
  tags.lastIndex = start + openTag.length;
  let depth = 1;
  for (let match = tags.exec(html); match; match = tags.exec(html)) {
    depth += match[0] === "</div>" ? -1 : 1;
    if (depth === 0) return html.slice(0, start) + html.slice(tags.lastIndex);
  }
  throw new Error(`Unclosed ${openTag}`);
}

/** The English path of a page key ("services/e-commerce" → "/services/e-commerce/"). */
export const keyPath = (key: string) => (key === "/" ? "/" : `/${key}/`);
