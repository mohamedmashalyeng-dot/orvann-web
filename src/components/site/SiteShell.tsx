/* eslint-disable @next/next/no-img-element -- static export: images are served as they are */
import type { ReactNode } from "react";
import { localePath, type Locale } from "@/content";
import { chrome } from "@/content/chrome";
import { keyPath, type PageKind } from "@/content/site-pages";
import { flags, isPublishedHref, site } from "@/config/site";
import { MenuToggle } from "./MenuToggle";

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

  return (
    <div className={kindClass[kind]}>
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
              <a className="language" href={localePath(other, keyPath(pageKey))} lang={other} hrefLang={other}>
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
      {children}
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand" href={home} aria-label="ORVANN">
                <img src="/brand/orvann-logo-name-black.png" alt="ORVANN" />
              </a>
              <p>{t.footer.tagline}</p>
            </div>
            <div>
              <h2>{t.footer.explore.title}</h2>
              {explore.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
            <div>
              <h2>{t.footer.contact.title}</h2>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phone.href}>{site.phone.display}</a>
              <p>{t.footer.contact.places}</p>
            </div>
            <div>
              <h2>{t.footer.follow.title}</h2>
              {site.social.map((item) => (
                <a key={item.id} href={item.href}>
                  {t.footer.follow.labels[item.id]}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <p>{t.footer.copyright}</p>
            <a href={localePath(locale, site.privacyPolicyUrl)}>{t.footer.privacy}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
