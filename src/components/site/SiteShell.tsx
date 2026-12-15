/* eslint-disable @next/next/no-img-element -- static export: images are served as they are */
import type { ReactNode } from "react";
import { localePath, type Locale } from "@/content";
import { chrome } from "@/content/chrome";
import { keyPath, type PageKind } from "@/content/site-pages";
import { flags, isPublishedHref, site } from "@/config/site";
import { MenuToggle } from "./MenuToggle";
import { FooterIcon } from "./FooterIcons";

/** The page frame's class, as on the reference site's <body> (src/styles/site keys off it). */
const kindClass: Record<PageKind, string> = {
  home: "orvann-home",
  inner: "orvann-inner",
  rest: "orvann-inner orvann-rest",
};

type Props = {
  locale: Locale;
  kind: PageKind;
  /** The page's key (src/content/site-pages.ts): its header tab and its other-language link. */
  pageKey: string;
  children: ReactNode;
};

/**
 * The frame of every site page: skip link, header and footer, as on ORVANN's reference site.
 * The header marks the section the page belongs to (aria-current), so the visitor always sees
 * where they are; each page's own banner then names the page itself.
 */
export function SiteShell({ locale, kind, pageKey, children }: Props) {
  const t = chrome[locale];
  const section = pageKey === "/" ? "home" : pageKey.split("/")[0];
  const home = localePath(locale, "/");
  const other: Locale = locale === "ar" ? "en" : "ar";
  const nav = t.nav.filter((item) => isPublishedHref(item.href));
  const explore = t.footer.explore.links.filter((item) => isPublishedHref(item.href));
  // Back goes to the page the visitor came from (PageCurtain); without one, to this page's parent.
  const parentKey = pageKey.includes("/") ? pageKey.split("/").slice(0, -1).join("/") : "/";
  const parent = localePath(locale, keyPath(parentKey));
  const backHref = isPublishedHref(parent) ? parent : home;

  return (
    <div className={kindClass[kind]} id="top">
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href={home} aria-label="ORVANN">
            <img src="/brand/orvann-logo-name-black.png" alt="ORVANN" />
          </a>
          <nav className="nav" id="primary-menu" aria-label={t.navLabel}>
            {nav.map((item) => (
              <a key={item.key} href={item.href} aria-current={item.key === section ? "page" : undefined}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            {flags.showArabic && (
              <a
                className="language"
                href={localePath(other, keyPath(pageKey))}
                lang={other}
                hrefLang={other}
                aria-label={t.languageName}
              >
                {t.language}
              </a>
            )}
            <a className="button lime" href={`${localePath(locale, "/contact-us/")}#project-form`}>
              {t.startProject}
            </a>
            <MenuToggle label={t.menuLabel} />
          </div>
        </div>
      </header>
      {pageKey !== "/" && (
        <div className="wrap page-back-bar">
          <a className="page-back" href={backHref} data-back="">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            {t.back}
          </a>
        </div>
      )}
      {children}
      {/* The footer: the brand, the site's sections, the ways to reach ORVANN and its
          channels, on ink; under a rule, the legal line, the privacy policy and a way back up. */}
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand" href={home} aria-label="ORVANN">
                <img src="/brand/orvann-logo-name-white.png" alt="ORVANN" width="884" height="448" />
              </a>
              <p>{t.footer.tagline}</p>
            </div>
            <nav className="footer-col" aria-labelledby="footer-explore">
              <h2 id="footer-explore">{t.footer.explore.title}</h2>
              <ul>
                {explore.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="footer-col">
              <h2>{t.footer.contact.title}</h2>
              <ul className="footer-contact">
                <li>
                  <a href={`mailto:${site.email}`}>
                    <FooterIcon name="mail" />
                    <span>{site.email}</span>
                  </a>
                </li>
                <li>
                  <a href={site.phone.href}>
                    <FooterIcon name="phone" />
                    <bdi dir="ltr">{site.phone.display}</bdi>
                  </a>
                </li>
                <li>
                  <span className="footer-place">
                    <FooterIcon name="pin" />
                    <span>{t.footer.contact.places}</span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h2>{t.footer.follow.title}</h2>
              <ul className="footer-social">
                {site.social
                  .filter((item) => item.href)
                  .map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.footer.follow.labels[item.id]}
                        title={t.footer.follow.labels[item.id]}
                      >
                        <FooterIcon name={item.id} />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>{t.footer.copyright}</p>
            <div className="footer-bottom-links">
              <a href={localePath(locale, site.privacyPolicyUrl)}>{t.footer.privacy}</a>
              <a className="footer-top-link" href="#top">
                {t.footer.backToTop}
                <FooterIcon name="up" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
