import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { contentFor, type LangParams } from "@/content/server";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { MailIcon } from "@/components/ui/Icons";
import { PageTitle } from "@/components/page/PageIntro";
import { ProjectForm } from "@/components/page/ProjectForm";
import styles from "./page.module.css";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const content = await contentFor(params);
  return pageMetadata(content, content.pages.contact.meta, "/contact-us/");
}

/**
 * Laid out as ORVANN's website update report asks (Dec 2026): the introduction and the
 * direct channels (#direct-contact) on one side, the form (#project-form, a free discovery
 * session) on a card on the other. On phones: introduction, form, then the direct channels.
 * The form posts to a small PHP handler on the host that records the lead in the CRM and
 * emails ORVANN.
 */
export default async function ContactPage({ params }: LangParams) {
  const content = await contentFor(params);
  const page = content.pages.contact;
  const { intro, direct } = page;

  const channels = [
    { id: "whatsapp", label: direct.phone, value: site.whatsapp.display, href: site.whatsapp.href, external: true },
    { id: "email", label: direct.email, value: site.email, href: `mailto:${site.email}`, external: false },
  ] as const;

  return (
    <section className={cn("tone-base", styles.contact)} aria-labelledby="page-title">
      <div className={cn("container", styles.layout)}>
        <div className={styles.intro}>
          <SectionLabel data-enter="meta" style={{ "--i": 0 } as CSSProperties}>
            {intro.label}
          </SectionLabel>
          <PageTitle title={intro.title} className={styles.title} />
          <div className={styles.text}>
            {intro.lede && (
              <p className="type-lede" data-enter="lede">
                {intro.lede}
              </p>
            )}
            {intro.body?.map((paragraph) => (
              <p key={paragraph} data-enter="lede">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <section id="project-form" className={styles.card} aria-labelledby="form-title">
          <h2 id="form-title" className={cn("type-h2", styles.cardTitle)}>
            {page.form.title}
          </h2>
          <ProjectForm locale={content.locale} copy={page.form} />
        </section>

        <section id="direct-contact" className={styles.direct} aria-labelledby="direct-title">
          <h2 id="direct-title" className={cn("type-h3", styles.directTitle)}>
            {direct.title}
          </h2>
          <ul className={styles.channels}>
            {channels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  className={styles.channel}
                  {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className={styles.channelIcon} aria-hidden="true">
                    {channel.id === "whatsapp" ? <SocialIcon id="whatsapp" /> : <MailIcon />}
                  </span>
                  <span className={styles.channelText}>
                    <span className={styles.channelLabel}>{channel.label}</span>
                    <span className={styles.channelValue} dir="ltr">
                      {channel.value}
                    </span>
                  </span>
                  {channel.external && <span className="visually-hidden">{content.a11y.newTab}</span>}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
