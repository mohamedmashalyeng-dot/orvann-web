import type { Metadata } from "next";
import { contentFor, type LangParams } from "@/content/server";
import { sitePage } from "@/content/site-pages";
import { SiteShell } from "@/components/site/SiteShell";
import { TitleText } from "@/components/site/TitleText";
import { sitePageMetadata } from "@/components/site/SitePageView";
import { ProjectForm } from "@/components/page/ProjectForm";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale } = await contentFor(params);
  return sitePageMetadata(locale, "contact-us");
}

/** The direct channels' marks: WhatsApp's speech bubble and an envelope. */
function ChannelIcon({ href }: { href: string }) {
  return href.startsWith("mailto:") ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4z" />
      <path className="glyph" d="M9.2 7.9c.4 0 .6.1.8.5l.7 1.6c.1.3 0 .6-.2.8l-.5.6a7 7 0 0 0 2.6 2.6l.6-.5c.2-.2.5-.3.8-.2l1.6.7c.4.2.5.4.5.8 0 .9-.8 1.6-1.8 1.6-3.2 0-6.6-3.4-6.6-6.6 0-1 .7-1.9 1.5-1.9z" />
    </svg>
  );
}

/**
 * Contact, in the simpler layout ORVANN asked for (Dec 2026): a light page on a faint square
 * grid, the invitation and the direct channels (#direct-contact) on one side and the form
 * (#project-form) in a card on the other; on phones the form comes straight after the
 * invitation, the channels under it. The form posts to a small PHP handler on the host that
 * records the lead in the CRM and emails ORVANN. A solution page's link (?need=<topic>)
 * chooses its topic.
 */
export default async function ContactPage({ params }: LangParams) {
  const content = await contentFor(params);
  const page = sitePage(content.locale, "contact-us");
  const copy = page.contact!;

  return (
    <SiteShell locale={content.locale} kind={page.kind} pageKey={page.key}>
      <main id="main" className={page.mainClass || undefined}>
        <section className="contact-page" aria-labelledby="page-title">
          <div className="wrap contact-layout">
            <div className="contact-intro" dangerouslySetInnerHTML={{ __html: page.html }} />
            <article id="project-form" className="contact-form-card" aria-labelledby="discovery-title">
              <h2 id="discovery-title">
                <TitleText>{copy.formTitle}</TitleText>
              </h2>
              <div className="form-scope">
                <ProjectForm locale={content.locale} copy={content.pages.contact.form} />
              </div>
            </article>
            <div id="direct-contact" className="contact-direct" role="group" aria-labelledby="direct-title">
              <h2 id="direct-title">
                <TitleText>{copy.directTitle}</TitleText>
              </h2>
              <ul>
                {copy.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} title={link.value}>
                      <ChannelIcon href={link.href} />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
