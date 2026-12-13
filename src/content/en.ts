/*
 * Since Dec 2026 the site's pages are built from ORVANN's reference site: their text is in
 * src/content/pages/<lang>/*.html and the header and footer in src/content/chrome.ts. From
 * this content only the site metadata, accessibility labels, the contact form, Careers, the
 * publications and the 404 page are still read; the rest is the earlier site's copy, kept
 * for reference until it is pruned.
 */
import { enPages } from "./en-pages";
import { enProjects } from "./en-projects";
import { serviceImage } from "./service-images";
import type { SiteContent } from "./types";

/**
 * English copy.
 *
 * Provenance key used in the comments below:
 *   [copy]     the site copy supplied by ORVANN (3 Oct 2026): global brand definition, every
 *              page, navigation and footer. Superseded for the homepage, footer and inner
 *              pages by ORVANN's own English copy of 8 Dec 2026, which they follow word for word
 *   [site]     taken or lightly edited from orvann.com (inspected 22 Sep 2026)
 *   [proposed] new copy written for this redesign — needs ORVANN sign-off
 */
export const en: SiteContent = {
  locale: "en",
  dir: "ltr",

  // Homepage SEO title and description, from ORVANN's English copy (8 Dec 2026); also the
  // site-wide defaults
  meta: {
    title: "ORVANN Integrated Solutions | Your Growth Partner",
    description:
      "At ORVANN Integrated Solutions, we understand your business, identify its challenges and uncover opportunities for growth, then we develop strategies and solutions built around your goals.",
    siteName: "ORVANN",
    ogLocale: "en_US",
  },

  notFound: {
    label: "Error 404",
    title: "This page doesn’t exist.",
    text: "The link may be old, or the page may have moved. Everything ORVANN offers is a click away from the homepage.",
    home: "Back to the homepage",
    contact: "Email us",
  },

  a11y: {
    skipToContent: "Skip to content",
    home: "ORVANN, home",
    primaryNav: "Primary",
    footerNav: "Footer",
    footerServices: "Services",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    newTab: "(opens in a new tab)",
    lightMode: "Light mode",
    whatsappFloat: "Chat with ORVANN on WhatsApp",
  },

  launch: {
    heroMessage: "ORVANN. Now in the UAE.",
    intro: {
      skip: "Skip intro",
      from: "Cairo",
      to: "UAE",
      eyebrow: "A new chapter",
      title: "Now in the UAE",
      place: "ORVANN in the United Arab Emirates",
    },
  },
  review: {
    proposedCopy: "Proposed copy",
  },

  // The nine solutions, by their names on the solutions page of ORVANN's English copy (8 Dec 2026).
  serviceNames: {
    strategy: "Business Strategy & Development",
    projects: "Project Management & Launch",
    marketing: "Marketing & Advertising Management",
    digital: "Software Development & Digital Solutions",
    representation: "Business Representation & Commercial Brokerage",
    supply: "Import, Export & Supply Solutions",
    ecommerce: "E-Commerce Solutions",
    events: "Exhibitions, Conferences & Events Management",
    craft: "Bespoke Artistry & Heritage Craftsmanship",
  },

  // [copy] primary and secondary calls to action. The second is [proposed]: it was "Book a
  // Meeting", but it opens the direct contact details, not a booking calendar (24 Oct 2026).
  actions: {
    startProject: { label: "Start a Project", href: "/contact-us/#project-form" },
    talkToUs: { label: "Talk to Us", href: "/contact-us/#direct-contact" },
  },

  // [copy]
  header: {
    nav: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about-us/" },
      { label: "Integrated Solutions", href: "/services/" },
      { label: "Our Work", href: "/our-projects/" },
      { label: "Contact", href: "/contact-us/" },
    ],
    menu: "Menu",
    close: "Close",
    language: { label: "Arabic", ariaLabel: "Read this page in Arabic" },
  },

  // ---- Homepage ----
  // ORVANN's own English copy (8 Dec 2026), word for word, to the end of the footer. The
  // homepage has no subheadline in English: the label and the two-line headline are its
  // first two lines.
  hero: {
    label: "Your Growth Partner",
    headline: [[{ text: "Strategic Thinking." }], [{ text: "Integrated Solutions.", accent: true }]],
    paragraphs: [
      "At ORVANN Integrated Solutions, we understand your business, identify its challenges and uncover opportunities for growth, then we develop strategies and solutions built around your goals.",
      "By combining strategic expertise with hands-on execution, we turn opportunities into practical steps that move your business forward.",
    ],
    primaryCta: { label: "Let’s Talk", href: "/contact-us/" },
    secondaryCta: { label: "Explore Our Solutions", href: "/services/" },
  },

  // The section keeps the layout of ORVANN's mockups of 1 Dec 2026; its label, title and
  // introduction are ORVANN's English copy. The hint is the layout's own.
  services: {
    label: "Our Integrated Solutions",
    title: "Solutions Built Around Your Business",
    intro: [
      "At ORVANN, we bring together advisory expertise, management capabilities and hands-on execution to develop solutions tailored to your business and its goals.",
      "Whether you need a specialised service or a connected set of solutions, we help you identify what matters, align strategy with execution and create real value for your business.",
    ],
    hint: "Choose a service to see its details.",
    items: [
      {
        title: "Business Strategy & Development",
        tagline: "See the bigger picture. Unlock new opportunities.",
        text: "We study your business, market and competitors to identify challenges and opportunities, evaluate your options and develop strategies that strengthen your competitive position and support growth.",
        image: serviceImage("strategy", "A Tucano business jet on the apron, a passenger stepping down, beside the Tucano logo."),
      },
      {
        title: "Project Management & Launch",
        tagline: "Connecting the dots. Delivering the vision.",
        text: "From understanding your concept, objectives and requirements to developing the right solutions, we coordinate the different stages of execution and keep every discipline aligned with your project goals.",
        image: serviceImage("projects", "Two men reviewing plans in front of INTRO’s red arch and buildings."),
      },
      {
        title: "Marketing & Advertising Management",
        tagline: "Marketing starts with understanding, not advertising.",
        text: "We study your market, audience and competitors to uncover what makes your brand distinct. Then we build strategies and campaigns that connect creative content with the right channels to strengthen your presence and reach your audience.",
        image: serviceImage("marketing", "Al Nour Optical’s website and brand on a laptop, a phone and glasses cases."),
      },
      {
        title: "Programming & Digital Solutions",
        tagline: "Technology that solves real business challenges.",
        text: "We identify your operational and customer needs, then develop the right websites, applications and systems to simplify processes, enhance user experience and support business growth.",
        image: serviceImage("digital", "Eagles Developments’ app and dashboard on a phone and a laptop."),
      },
      {
        title: "Business Representation & Commercial Brokerage",
        tagline: "Connecting your business to the right opportunities.",
        text: "We explore your products, services and target markets to identify commercial opportunities, connect you with potential partners and customers, and facilitate relationships and negotiations that support expansion.",
        image: serviceImage("representation", "Tucano Aviation’s company profile, open at its cargo service."),
      },
      {
        title: "Import, Export & Supply Solutions",
        tagline: "The right solution, not just what’s available.",
        text: "We understand your requirements, explore sourcing options and compare alternatives to help you make informed choices. We then coordinate procurement and supply in line with the agreed specifications.",
        image: serviceImage("supply", "Tucano-branded luggage tags on a blue suitcase."),
      },
      {
        title: "E-Commerce Solutions",
        tagline: "Connecting digital opportunity with a seamless shopping experience.",
        text: "We study your products, customer behaviour and market opportunities to identify the right sales channels and develop an online shopping experience, from product discovery to checkout, that supports sales growth.",
        image: serviceImage("ecommerce", "Eagles Developments’ Instagram on a phone."),
      },
      {
        title: "Exhibitions, Conferences & Events Management",
        tagline: "Make every event count.",
        text: "We understand your objectives and audience, then develop a concept and experience that bring design, preparation, promotion and execution together to reflect your brand and strengthen its presence.",
        image: serviceImage("events", "A conference stage with blue screens and lights."),
      },
      {
        title: "Bespoke Artistry & Heritage Craftsmanship",
        tagline: "Original ideas. One-of-a-kind creations.",
        text: "We design and produce exclusive artworks, decorative pieces and custom products. From concept and material selection to craftsmanship and finishing, every detail reflects your identity and the purpose behind the piece.",
        image: serviceImage("craft", "Three oval boxes inlaid with mother-of-pearl, on stone."),
      },
    ],
    process: {
      label: "Our Approach",
      steps: [
        "Understand your needs",
        "Identify the opportunity or challenge",
        "Define the right solution",
        "Support execution and follow-up",
      ],
    },
  },

  work: {
    label: "Our Work",
    title: "Different challenges. Tailored solutions.",
    paragraphs: [
      "Discover how we bring our expertise together to meet client needs and turn ideas and challenges into practical projects and solutions.",
    ],
    viewProject: "View project",
    link: { label: "View All Work", href: "/our-projects/" },
  },

  vision: {
    title: "Our Vision",
    text: "To become a leading model for strategic growth partnerships, bringing expertise and integrated solutions together to unlock new opportunities for success. We aspire to extend our impact from the Arab region to global markets and become a trusted partner in every client’s growth journey.",
  },
  mission: {
    title: "Our Mission",
    text: "To be a genuine partner in our clients’ growth by understanding their challenges, identifying opportunities from a broader perspective and developing innovative, integrated solutions tailored to their needs. We work alongside them to turn strategy into action and create lasting business value.",
  },

  philosophy: {
    title: "Our Philosophy",
    points: [
      {
        title: "We See the Bigger Picture",
        text: "We look beyond individual challenges to understand how your business and the factors shaping it connect, uncovering opportunities and solutions that might otherwise go unnoticed.",
      },
      {
        title: "Your Business Comes First",
        text: "We recommend what your business genuinely needs, not simply what we offer. We help you prioritise and choose the solutions best suited to your objectives.",
      },
      {
        title: "Expertise Works Better Together",
        text: "We connect advisory, commercial, creative and digital expertise so that each solution complements the others and serves the same business goals.",
      },
      {
        title: "Partners Beyond the Plan",
        text: "Our role goes beyond ideas and recommendations. We work alongside you to implement the agreed solutions, monitor progress and refine them as your needs evolve.",
      },
    ],
  },

  closing: {
    title: "Let’s Build What’s Next",
    text: "Whether you are planning a new project or developing an existing business, share your ambitions and challenges with us. Together, we can explore opportunities and identify the right next step for your growth.",
    primary: { label: "Let’s Talk About Your Business", href: "/contact-us/#project-form" },
  },

  footer: {
    name: "ORVANN Integrated Solutions",
    explore: {
      title: "Explore ORVANN",
      links: [
        { label: "About Us", href: "/about-us/" },
        { label: "Integrated Solutions", href: "/services/" },
        { label: "Our Work", href: "/our-projects/" },
        { label: "Contact Us", href: "/contact-us/" },
      ],
    },
    contact: { title: "Get in Touch", address: "Egypt & UAE" },
    follow: "Follow ORVANN",
    social: { linkedin: "LinkedIn", instagram: "Instagram", facebook: "Facebook", whatsapp: "WhatsApp" },
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
  },

  pages: enPages,
  projects: enProjects,
};
