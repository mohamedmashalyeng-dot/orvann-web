import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import { contentFor, type LangParams } from "@/content/server";
import { analyticsId, flags, googleSiteVerification, publishedLocales, siteUrl } from "@/config/site";
import { analyticsScript } from "@/lib/analytics";
import { curtainScript } from "@/components/motion/curtain";
import { AccordionMotion } from "@/components/motion/AccordionMotion";
import { ButtonHover } from "@/components/motion/ButtonHover";
import { Filmstrips } from "@/components/motion/Filmstrips";
import { BlueLiquid } from "@/components/motion/BlueLiquid";
import { CapabilityGlow } from "@/components/motion/CapabilityGlow";
import { PageCurtain } from "@/components/motion/PageCurtain";
import { Reveals } from "@/components/motion/Reveals";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { VisionMerge } from "@/components/motion/VisionMerge";
import { ApproachUnfold } from "@/components/motion/ApproachUnfold";
import { DEFAULT_THEME, themeScript } from "@/theme/theme";

// English text and labels (ORVANN's new direction: Inter for body, subheadings and captions).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// English headlines: Archivo with its width axis, drawn in to a bold condensed sans.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// The italic serif of the brand lines ("Strategy. Creative. Execution.").
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
  preload: false,
});

// Arabic text on the site's pages: Cairo (SIL Open Font License), the very file ORVANN's
// reference site uses. It holds Arabic only, so Latin text in Arabic pages falls back to Arial,
// as there (no metric-adjusted fallback). The standalone Careers page keeps Thmanyah Sans,
// declared with @font-face in globals.css. Only Arabic text asks for it.
const cairo = localFont({
  src: "../fonts/cairo-ar.woff2",
  weight: "400 900",
  style: "normal",
  variable: "--font-cairo",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const fontVariables = [inter, archivo, instrument, cairo].map((font) => font.variable).join(" ");

// Only the published languages are built; anything else under the language segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedLocales.map((lang) => ({ lang }));
}

// Shared metadata. Each page sets its own title, canonical URL and sharing tags
// (src/lib/metadata.ts); the icons come from the file conventions in src/app.
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const content = await contentFor(params);
  return {
    metadataBase: new URL(siteUrl),
    title: content.meta.title,
    description: content.meta.description,
    applicationName: content.meta.siteName,
    // Staging and previews (ORVANN_ALLOW_INDEXING=false) stay out of search results.
    robots: flags.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
    verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
  };
}

// The header's navy, as on ORVANN's reference site.
export const viewport: Viewport = {
  themeColor: "#090c13",
};

// The document itself: fonts and theme. Each page brings its own frame and skip link: the
// site's pages render src/components/site/SiteShell, the standalone Careers page its own.
// suppressHydrationWarning: the theme script may change data-theme before React hydrates.
export default async function RootLayout({ children, params }: Readonly<{ children: React.ReactNode }> & LangParams) {
  const content = await contentFor(params);

  return (
    <html
      lang={content.locale}
      dir={content.dir}
      data-theme={DEFAULT_THEME}
      data-scroll-behavior="smooth"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + curtainScript }} />
      </head>
      <body id="top" className="tone-base">
        <PageCurtain />
        {children}
        <SmoothScroll />
        <Reveals />
        <Filmstrips />
        <ButtonHover />
        <AccordionMotion />
        <VisionMerge />
        <ApproachUnfold />
        <CapabilityGlow />
        <BlueLiquid />
        {analyticsId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} />
            <Script id="analytics" dangerouslySetInnerHTML={{ __html: analyticsScript(analyticsId) }} />
          </>
        )}
      </body>
    </html>
  );
}
