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

/**
 * Contact, as on ORVANN's reference site: the banner, then the discovery form (#project-form)
 * beside the direct channels (#direct-contact). Where the reference links out to the form, the
 * form is here: it posts to a small PHP handler on the host that records the lead in the CRM
 * and emails ORVANN. A solution page's link (?need=<topic>) chooses its topic.
 */
export default async function ContactPage({ params }: LangParams) {
  const content = await contentFor(params);
  const page = sitePage(content.locale, "contact-us");
  const copy = page.contact!;

  return (
    <SiteShell locale={content.locale} kind={page.kind} pageKey={page.key}>
      <main id="main" className={page.mainClass || undefined}>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: page.html }} />
        <section className="rest-section rest-contact-area">
          <div className="wrap contact-grid">
            <article id="project-form" className="contact-card" aria-labelledby="discovery-title">
              <h2 id="discovery-title">
                <TitleText>{copy.formTitle}</TitleText>
              </h2>
              <div className="form-scope">
                <ProjectForm locale={content.locale} copy={content.pages.contact.form} />
              </div>
            </article>
            <article id="direct-contact" className="contact-card" aria-labelledby="direct-title">
              <h2 id="direct-title">
                <TitleText>{copy.directTitle}</TitleText>
              </h2>
              <div className="contact-links">
                {copy.links.map((link) => (
                  <a key={link.href} href={link.href}>
                    <span>{link.label}</span>
                    <bdi dir="ltr">{link.value}</bdi>
                  </a>
                ))}
              </div>
            </article>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
