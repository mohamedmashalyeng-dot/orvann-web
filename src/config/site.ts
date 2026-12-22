import type { Locale } from "@/content";

/**
 * Business facts that do not change between languages.
 * Source: orvann.com home, contact and about pages (inspected 22 Sep 2026). The Facebook
 * URL is where the site's own Facebook link redirects.
 */
export const site = {
  name: "ORVANN",
  email: "info@orvann.com",
  phone: { display: "+20 109 777 2331", href: "tel:+201097772331" },
  whatsapp: { display: "+20 109 777 2331", href: "https://wa.me/201097772331" },
  social: [
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/orvann/" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/orvann.integrated.solutions/" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1J4qtEAmuL/" },
  ],
  privacyPolicyUrl: "/privacy-policy/",
  address: { street: "Al-Haram St.", locality: "Giza", countryCode: "EG" },
  /** Square brand mark used for structured data (the site icon from orvann.com). */
  logoPath: "/brand/orvann-mark.png",
} as const;

export type Partner = {
  name: string;
  /** White-on-transparent logo, trimmed to its visible bounds. */
  src: string;
  width: number;
  height: number;
  /** Full-colour logo with the same bounds, shown on hover. */
  colorSrc?: string;
  /** The partner's own website (verified). Without one, the logo links to `project`. */
  href?: string;
  /** Slug of the partner's case study on this site. */
  project: string;
};

/**
 * Logos shown under "Our Success Stories" on orvann.com. Names are read from the logos and
 * matched to the project pages on orvann.com/our-projects (the Arabic mark is Diwanyah
 * Culture). Websites and colour logos were checked against each partner's own site on
 * 25 Sep 2026 (the logo on the site had to match this one); colour files come from those
 * sites, and Al Marefa Tech's is its mark in the teal of its site. Partners with no
 * verified website or colour logo yet fall back to their case study and a plain highlight.
 */
export const partners: readonly Partner[] = [
  {
    name: "Eagles Developments",
    src: "/partners/eagles.png",
    width: 318,
    height: 215,
    colorSrc: "/partners/eagles-color.png",
    href: "https://www.eagles-developments.com/",
    project: "eagles-real-estate-development",
  },
  {
    name: "Tucano",
    src: "/partners/tucano.png",
    width: 512,
    height: 120,
    colorSrc: "/partners/tucano-color.png",
    // No website link for now: tucano.almarefatech.com answered every request with WordPress's
    // "critical error" page (HTTP 500) on 24 Oct 2026. Add it back once that site works again.
    project: "tucano-2",
  },
  {
    name: "Al Marefa Tech",
    src: "/partners/marefa.svg",
    width: 191,
    height: 65,
    colorSrc: "/partners/marefa-color.svg",
    href: "https://almarefatech.com/",
    project: "al-marefah-tech",
  },
  { name: "RGC", src: "/partners/rgc.svg", width: 155, height: 50, project: "rgc-brokerage" },
  { name: "Alnour Optical", src: "/partners/alnour.png", width: 768, height: 166, project: "al-nour-optics" },
  {
    name: "Plaza Gardens Developments",
    src: "/partners/plaza.svg",
    width: 168,
    height: 65,
    href: "https://www.plazagardens.com/",
    project: "plaza-garden-real-estate-development",
  },
  { name: "Diwanyah Culture", src: "/partners/moltqa.svg", width: 48, height: 66, project: "diwanyah-culture" },
  { name: "Modern Fix", src: "/partners/fix.svg", width: 65, height: 65, project: "modern-fix" },
];

/**
 * Build-time switches, read on the server only. Every default is the production state
 * (orvann.com), so a build with no environment variables is the public release.
 */
export const flags = {
  /**
   * Parts of the site that can be hidden for a while: published unless switched off with
   * "false" (both published again on 8 Oct 2026). Their code and content stay; hidden, they
   * are neither published nor linked (Arabic is not built; Our Work is built, as Next
   * requires, and scripts/hide-unpublished.mjs takes it out of out/), and public/.htaccess
   * sends their URLs on (Our Work to the homepage, Arabic to English).
   */
  showWork: process.env.ORVANN_SHOW_WORK !== "false",
  showArabic: process.env.ORVANN_SHOW_ARABIC !== "false",
  /**
   * The Our Work page itself (/our-projects/, the list of case studies): hidden since ORVANN's
   * website review (22 Dec 2026) unless switched on with "true". Its code and content stay,
   * and the case studies stay published: the solution pages link to them, and the header marks
   * Integrated Solutions on them. Hidden, the page is neither published (scripts/
   * hide-unpublished.mjs takes it out of out/) nor linked, and two rules in public/.htaccess
   * send its address home. They act whatever is on the server, because the upload never
   * deletes the page already there: remove them when it is published again (the tests fail
   * while the page is built and the rules are still there).
   */
  showWorkPage: process.env.ORVANN_SHOW_WORK_PAGE === "true",
  /** Show "Proposed copy" tags on sections whose wording still needs sign-off. */
  reviewMode: process.env.ORVANN_REVIEW_MODE === "true",
  /**
   * Let search engines index the site: on unless switched off with "false", which staging
   * and preview builds must do. (It was off by default until 24 Oct 2026, and a production
   * build without the variable kept orvann.com out of search results.)
   */
  allowIndexing: process.env.ORVANN_ALLOW_INDEXING !== "false",
} as const;

/**
 * Google Search Console verification token. The live site carries one in a meta tag;
 * set it here at cut-over if Search Console ownership relies on that tag (not DNS).
 */
/**
 * Publications archived for a while: their content stays in src/content, but they are
 * neither built nor listed, and public/.htaccess sends their addresses to About (the upload
 * never deletes, so the old pages stay on the server behind those rules). The company profile
 * is archived until its new edition is ready (16 Dec 2026); to publish it again, take its
 * slug off this list and remove its rules from public/.htaccess.
 */
export const archivedPublications: readonly string[] = ["company-profile"];

/** Whether a publication is on the site (not archived). */
export const isPublishedPublication = (slug: string) => !archivedPublications.includes(slug);

/** The languages that are built and linked: English, plus Arabic when it is switched on. */
export const publishedLocales: readonly Locale[] = flags.showArabic ? ["en", "ar"] : ["en"];

/**
 * Whether a link may be shown: links into Our Work disappear while it is hidden, and links to
 * the Our Work page itself while that page is.
 */
export const isPublishedHref = (href: string) => {
  if (!/^(\/ar)?\/our-projects\//.test(href)) return true;
  if (!flags.showWork) return false;
  return flags.showWorkPage || !/^(\/ar)?\/our-projects\/(#.*)?$/.test(href);
};

export const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION || undefined;

/**
 * Google Analytics 4 measurement ID ("G-…"). Without one, no analytics code is loaded. A
 * project form that reaches ORVANN is recorded as its own event (generate_lead), apart from
 * clicks on the button.
 */
export const analyticsId = /^G-[A-Z0-9]+$/.test(process.env.ORVANN_GA_ID ?? "") ? process.env.ORVANN_GA_ID : undefined;

/** Canonical origin for metadata, sitemap and structured data. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://orvann.com").replace(/\/$/, "");
