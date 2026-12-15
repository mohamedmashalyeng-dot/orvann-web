import type { Locale } from "@/content";

/**
 * The words of the site's frame (skip link, header, footer), word for word from ORVANN's
 * reference site (orvann-identity-refinement, Dec 2026). The page content itself lives in
 * src/content/pages/<lang>/*.html, taken from the same site.
 */
export type Chrome = {
  skip: string;
  navLabel: string;
  menuLabel: string;
  /** The other language's link text, as shown in the header ("Ar", "EN"). */
  language: string;
  /** The other language's full name, read out by screen readers in place of the short link text. */
  languageName: string;
  startProject: string;
  /** The back button at the top of every page but the homepage. */
  back: string;
  nav: { key: string; href: string; label: string }[];
  footer: {
    tagline: string;
    explore: { title: string; links: { href: string; label: string }[] };
    contact: { title: string; places: string };
    follow: { title: string; labels: Record<"linkedin" | "instagram" | "facebook" | "tiktok", string> };
    copyright: string;
    privacy: string;
    backToTop: string;
  };
};

const en: Chrome = {
  skip: "Skip to content",
  navLabel: "Main navigation",
  menuLabel: "Menu",
  language: "Ar",
  languageName: "العربية",
  back: "Back",
  startProject: "Start a Project",
  nav: [
    { key: "home", href: "/", label: "Home" },
    { key: "about-us", href: "/about-us/", label: "About" },
    { key: "services", href: "/services/", label: "Integrated Solutions" },
    { key: "our-projects", href: "/our-projects/", label: "Our Work" },
    { key: "contact-us", href: "/contact-us/", label: "Contact" },
  ],
  footer: {
    tagline: "Your Growth Partner",
    explore: {
      title: "Explore ORVANN",
      links: [
        { href: "/about-us/", label: "About Us" },
        { href: "/services/", label: "Integrated Solutions" },
        { href: "/our-projects/", label: "Our Work" },
        { href: "/contact-us/", label: "Contact Us" },
      ],
    },
    contact: { title: "Get in Touch", places: "Egypt & UAE" },
    follow: { title: "Follow ORVANN", labels: { linkedin: "LinkedIn", instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" } },
    copyright: "© 2026 ORVANN Integrated Solutions. All rights reserved.",
    privacy: "Privacy Policy",
    backToTop: "Back to top",
  },
};

const ar: Chrome = {
  skip: "انتقل للمحتوى",
  navLabel: "القائمة الرئيسية",
  menuLabel: "القائمة",
  language: "EN",
  languageName: "English",
  back: "رجوع",
  startProject: "ابدأ مشروعك",
  nav: [
    { key: "home", href: "/ar/", label: "الرئيسية" },
    { key: "about-us", href: "/ar/about-us/", label: "عن أورفان" },
    { key: "services", href: "/ar/services/", label: "الحلول المتكاملة" },
    { key: "our-projects", href: "/ar/our-projects/", label: "أعمالنا" },
    { key: "contact-us", href: "/ar/contact-us/", label: "تواصل معنا" },
  ],
  footer: {
    tagline: "شريكك في النمو والنجاح",
    explore: {
      title: "اكتشف أورفان",
      links: [
        { href: "/ar/about-us/", label: "عن أورفان" },
        { href: "/ar/services/", label: "حلولنا المتكاملة" },
        { href: "/ar/our-projects/", label: "أعمالنا" },
        { href: "/ar/contact-us/", label: "تواصل معنا" },
      ],
    },
    contact: { title: "تواصل معنا", places: "مصر والإمارات" },
    follow: { title: "تابع أورفان", labels: { linkedin: "لينكدإن", instagram: "إنستجرام", facebook: "فيسبوك", tiktok: "تيك توك" } },
    copyright: "© 2026 أورفان للحلول المتكاملة. جميع الحقوق محفوظة.",
    privacy: "سياسة الخصوصية",
    backToTop: "العودة للأعلى",
  },
};

export const chrome: Record<Locale, Chrome> = { en, ar };
