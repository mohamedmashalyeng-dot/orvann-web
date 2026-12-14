/*
 * Since Dec 2026 the site's pages are built from ORVANN's reference site: their text is in
 * src/content/pages/<lang>/*.html and the header and footer in src/content/chrome.ts. From
 * this content only the site metadata, accessibility labels, the contact form, Careers, the
 * publications and the 404 page are still read; the rest is the earlier site's copy, kept
 * for reference until it is pruned.
 */
import { arPages } from "./ar-pages";
import { arProjects } from "./ar-projects";
import { serviceImage } from "./service-images";
import type { SiteContent } from "./types";

/**
 * Arabic copy.
 *
 * Provenance, as in en.ts:
 *   [site]         taken or lightly edited from orvann.com/ar (inspected 25 Sep 2026)
 *   [translation]  translated from the English copy — needs review by a native copywriter
 * Client and brand names stay in Latin script, as on their logos.
 */
export const ar: SiteContent = {
  locale: "ar",
  dir: "rtl",

  // The homepage SEO title and description, from ORVANN's copy (20 Nov 2026); also the site-wide defaults
  meta: {
    title: "أورفان للحلول المتكاملة | شريكك في النمو والنجاح",
    description:
      "في أورفان للحلول المتكاملة، نفهم أعمالك، ونحلل تحدياتك، ونكتشف فرص نموك، لنقدم لك الاستراتيجيات والحلول التي تناسب أهدافك.",
    siteName: "أورفان",
    ogLocale: "ar_EG",
  },

  // [translation]
  notFound: {
    label: "خطأ 404",
    title: "هذه الصفحة غير موجودة.",
    text: "ربما يكون الرابط قديمًا، أو نُقلت الصفحة. كل ما تقدمه أورفان على بُعد نقرة من الصفحة الرئيسية.",
    home: "العودة إلى الصفحة الرئيسية",
    contact: "راسلنا",
  },

  a11y: {
    skipToContent: "تخطَّ إلى المحتوى",
    home: "أورفان، الصفحة الرئيسية",
    primaryNav: "القائمة الرئيسية",
    footerNav: "روابط التذييل",
    footerServices: "الخدمات",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
    newTab: "(يفتح في علامة تبويب جديدة)",
    lightMode: "الوضع الفاتح",
    whatsappFloat: "تحدّث مع أورفان عبر واتساب",
  },

  launch: {
    heroMessage: "أورفان الآن في الإمارات",
    intro: {
      skip: "تخطَّ المقدمة",
      from: "القاهرة",
      to: "الإمارات",
      eyebrow: "فصل جديد في رحلتنا",
      title: "الآن في الإمارات",
      place: "أورفان في الإمارات العربية المتحدة",
    },
  },
  review: {
    proposedCopy: "نص مقترح",
  },

  // The nine solutions as named on the Integrated Solutions page (25 Nov 2026).
  serviceNames: {
    strategy: "استراتيجية وتطوير الأعمال",
    projects: "إدارة المشاريع والإطلاق",
    marketing: "إدارة التسويق والدعاية",
    digital: "البرمجة والحلول الرقمية",
    representation: "تمثيل الشركات والوساطة التجارية",
    supply: "الاستيراد والتصدير والتوريدات",
    ecommerce: "التجارة الإلكترونية",
    events: "المؤتمرات والمعارض والفعاليات",
    craft: "التصميم والإنتاج الحرفي حسب الطلب",
  },

  actions: {
    startProject: { label: "ابدأ مشروعك", href: "/ar/contact-us/#project-form" },
    talkToUs: { label: "تحدّث معنا", href: "/ar/contact-us/#direct-contact" },
  },

  header: {
    nav: [
      { label: "الرئيسية", href: "/ar/" },
      { label: "من نحن", href: "/ar/about-us/" },
      { label: "حلولنا المتكاملة", href: "/ar/services/" },
      { label: "أعمالنا", href: "/ar/our-projects/" },
      { label: "تواصل معنا", href: "/ar/contact-us/" },
    ],
    menu: "القائمة",
    close: "إغلاق",
    language: { label: "الإنجليزية", ariaLabel: "اقرأ هذه الصفحة بالإنجليزية" },
  },

  // ---- Homepage ----
  // The homepage copy supplied by ORVANN (20 Nov 2026), word for word, to the end of the footer.
  // No small line above the headline: "شريكك في النمو" repeated the headline, and the
  // company's name repeated the first paragraph (ORVANN, Dec 2026).
  hero: {
    headline: [[{ text: "شريكك في" }], [{ text: "النمو والنجاح", accent: true }]],
    subheadline: "استراتيجيات أعمال وحلول متكاملة تصنع الفارق.",
    paragraphs: [
      "في أورفان للحلول المتكاملة، نفهم أعمالك، ونحلل تحدياتك، ونكتشف فرص نموك، لنقدم لك الاستراتيجيات والحلول التي تناسب أهدافك.",
      "نجمع بين الخبرة الاستشارية والقدرة التنفيذية، لنساعدك على تحويل الفرص إلى خطوات عملية تدعم نجاح أعمالك.",
    ],
    primaryCta: { label: "لنتحدث", href: "/ar/contact-us/" },
    secondaryCta: { label: "استكشف حلولنا", href: "/ar/services/" },
  },

  // The section's heading follows ORVANN's mockups of 1 Dec 2026.
  services: {
    label: "قدراتنا وخدماتنا",
    title: "حلول متكاملة تبدأ من احتياجك.",
    intro: ["خدمات استشارية وإدارية وتنفيذية، وفق أولويات أعمالك."],
    hint: "اختر الخدمة للتعرّف على تفاصيلها.",
    items: [
      {
        title: "استراتيجية وتطوير الأعمال",
        tagline: "نرى الصورة الكاملة لنكتشف فرص النمو.",
        text: "ندرس طبيعة أعمالك والسوق والمنافسين، ونحلل التحديات والفرص المتاحة، لنساعدك على تقييم البدائل واختيار التوجهات والاستراتيجيات التي تعزز قدرتك على المنافسة وتدعم نمو أعمالك.",
        image: serviceImage("strategy", "طائرة رجال أعمال من Tucano على المدرج ومسافرة تنزل منها، بجوار شعار Tucano."),
      },
      {
        // ORVANN asked for this one's description only, without its short line.
        title: "إدارة المشاريع",
        text: "نبدأ بفهم فكرة مشروعك وأهدافه ومتطلباته، ثم نطور الحلول المناسبة وننسق مراحل تنفيذها، ونتابع معك ترابط الأعمال والتخصصات المختلفة، حتى تتكامل الجهود لتحقيق أهداف المشروع.",
        image: serviceImage("projects", "رجلان يراجعان مخططات أمام قوس INTRO الأحمر ومبانيه."),
      },
      {
        title: "إدارة التسويق والدعاية",
        tagline: "لا نبدأ بالإعلان، بل بفهم ما يحتاجه السوق.",
        text: "ندرس السوق والجمهور والمنافسين، ونكتشف ما يميز علامتك التجارية، ثم نطور الاستراتيجيات والحملات التسويقية، ونوظف المحتوى والإبداع والقنوات المناسبة لتعزيز حضورك والوصول إلى عملائك المستهدفين.",
        image: serviceImage("marketing", "موقع Al Nour Optical وهويتها على حاسوب محمول وهاتف وعلب نظارات."),
      },
      {
        title: "البرمجة والحلول الرقمية",
        tagline: "التكنولوجيا وسيلة لحل تحديات أعمالك.",
        text: "نفهم احتياجات نشاطك والتحديات التي تواجه عملاءك، ثم نحدد الحلول الرقمية المناسبة ونطور المواقع والتطبيقات والأنظمة والبرامج التي تساعد على تبسيط العمليات وتحسين تجربة المستخدم ودعم تطور أعمالك.",
        image: serviceImage("digital", "تطبيق Eagles Developments ولوحة بياناتها على هاتف وحاسوب محمول."),
      },
      {
        title: "التمثيل والوساطة التجارية",
        tagline: "نربط أعمالك بالفرص والشراكات المناسبة.",
        text: "ندرس منتجاتك وخدماتك والأسواق المستهدفة، ونساعدك على اكتشاف فرص تجارية جديدة، والتواصل مع الشركاء والعملاء المحتملين، وتسهيل العلاقات والمفاوضات التي تدعم توسع أعمالك.",
        image: serviceImage("representation", "ملف شركة Tucano Aircraft مفتوحًا على صفحة خدمة الشحن."),
      },
      {
        title: "الاستيراد والتصدير والتوريدات",
        tagline: "نبحث عن الحل المناسب، لا مجرد المنتج المتاح.",
        text: "نفهم احتياجاتك ومواصفات المنتجات المطلوبة، ونبحث في الأسواق ومصادر التوريد، ونقارن البدائل لنساعدك على اختيار الأنسب، ثم ننسق عمليات الشراء والتوريد ونتابع تنفيذها وفق المتطلبات المتفق عليها.",
        image: serviceImage("supply", "بطاقات أمتعة بعلامة Tucano على حقيبة سفر زرقاء."),
      },
      {
        title: "التجارة الإلكترونية",
        tagline: "نربط فرص السوق الرقمي بتجربة شراء متكاملة.",
        text: "ندرس طبيعة منتجاتك وسلوك عملائك وفرص السوق، ثم نساعدك على اختيار قنوات البيع المناسبة وتطوير تجربة التسوق الإلكتروني، من عرض المنتجات إلى إتمام الطلب، بما يدعم نمو مبيعاتك.",
        image: serviceImage("ecommerce", "حساب Eagles Developments على إنستجرام في هاتف محمول."),
      },
      {
        title: "المؤتمرات والمعارض والفعاليات",
        tagline: "نحوّل كل مشاركة إلى فرصة تخدم أهداف أعمالك.",
        text: "نفهم أهداف مشاركتك والجمهور المستهدف، ثم نطور الفكرة والتجربة المناسبة، ونجمع بين التصميم والتجهيز والترويج والتنفيذ في تجربة متكاملة تعكس هوية علامتك التجارية وتدعم حضورها.",
        image: serviceImage("events", "مسرح مؤتمر بشاشات زرقاء وإضاءة."),
      },
      {
        title: "التصميم والإنتاج الحرفي حسب الطلب",
        tagline: "نحوّل الأفكار إلى قطع حصرية تحمل قيمة علامتك.",
        text: "نبتكر وننفذ قطعًا فنية وتحفًا ومنتجات حصرية مصممة خصيصًا لعملائنا، تجمع بين الإبداع والحرفية اليدوية ودقة التفاصيل، من تطوير الفكرة واختيار الخامات إلى التصنيع والتشطيب، لتقديم منتجات مميزة تعكس هوية العميل والغرض منها.",
        image: serviceImage("craft", "ثلاثة صناديق بيضاوية مطعّمة بالصدف على حجر."),
      },
    ],
    process: {
      label: "كيف نعمل",
      steps: ["نفهم الاحتياج", "نكتشف الفرصة أو التحدي", "نحدد الحل المناسب", "نساعد في تنفيذه ومتابعته"],
    },
  },

  work: {
    label: "أعمالنا",
    title: "مشروعات مختلفة، وحلول مصممة لكل تحدٍ.",
    paragraphs: [
      "اكتشف كيف وظّفنا خبراتنا المتكاملة لتلبية احتياجات عملائنا، وتحويل أفكارهم وتحدياتهم إلى مشروعات وحلول عملية.",
    ],
    viewProject: "عرض المشروع",
    link: { label: "شاهد كل الأعمال", href: "/ar/our-projects/" },
  },

  vision: {
    title: "رؤيتنا",
    text: "أن تصبح أورفان نموذجًا رائدًا للشراكة الاستراتيجية في نمو الأعمال، حيث تتكامل الخبرات والحلول ضمن رؤية شاملة تصنع فرصًا جديدة للنجاح، وأن يمتد تأثيرنا من الوطن العربي إلى الأسواق العالمية، لنكون شريكًا موثوقًا في رحلة نمو كل عميل.",
  },
  mission: {
    title: "رسالتنا",
    text: "أن نكون شريكًا حقيقيًا في نمو أعمال عملائنا، من خلال فهم تحدياتهم واكتشاف فرصهم برؤية شاملة، وتقديم حلول مبتكرة تتكامل فيها خبراتنا وتخصصاتنا وفق احتياجات كل عميل، مع دعمه ومرافقته في تحويل الاستراتيجيات إلى خطوات عملية تحقق قيمة مستدامة لأعماله.",
  },

  philosophy: {
    title: "فلسفتنا في العمل",
    points: [
      {
        title: "نرى الصورة الكاملة.",
        text: "لا ننظر إلى التحديات بمعزل عن بعضها، بل نفهم طبيعة أعمالك والعوامل المؤثرة فيها، لنكتشف فرصًا وحلولًا قد لا تظهر عند النظر إلى كل جانب منفردًا.",
      },
      {
        title: "نضع مصلحتك أولًا.",
        text: "لا نقدم خدمات لمجرد توفرها لدينا، بل نوصي بما يحتاجه عملك فعلًا، ونساعدك على تحديد الأولويات واختيار الحلول الأكثر ملاءمة لأهدافك.",
      },
      {
        title: "نحقق التكامل بين التخصصات.",
        text: "نربط الخبرات الاستشارية والتجارية والإبداعية والرقمية، لتعمل الحلول المختلفة بتناغم، ويكمل كل منها الآخر في خدمة أهداف أعمالك.",
      },
      {
        title: "نبقى شركاء في التنفيذ.",
        text: "لا يتوقف دورنا عند تقديم الأفكار والتوصيات، بل نعمل إلى جانبك في تطبيق الحلول المتفق عليها، ومتابعة تقدمها، وتطويرها وفق احتياجات العمل.",
      },
    ],
  },

  closing: {
    title: "لنبدأ بما هو قادم.",
    text: "سواء كنت تخطط لمشروع جديد أو تسعى لتطوير أعمالك، شاركنا طموحاتك وتحدياتك، ولنكتشف معًا الفرص ونحدد الخطوة الأنسب لنمو أعمالك.",
    primary: { label: "لنتحدث عن أعمالك", href: "/ar/contact-us/#project-form" },
  },

  footer: {
    name: "أورفان للحلول المتكاملة",
    explore: {
      title: "استكشف أورفان",
      links: [
        { label: "عن أورفان", href: "/ar/about-us/" },
        { label: "حلولنا المتكاملة", href: "/ar/services/" },
        { label: "أعمالنا", href: "/ar/our-projects/" },
        { label: "تواصل معنا", href: "/ar/contact-us/" },
      ],
    },
    contact: { title: "تواصل معنا", address: "مصر والإمارات" },
    follow: "تابع أورفان",
    social: { linkedin: "لينكدإن", instagram: "إنستجرام", facebook: "فيسبوك", whatsapp: "واتساب" },
    rights: "جميع الحقوق محفوظة.",
    privacy: "سياسة الخصوصية",
  },

  pages: arPages,
  projects: arProjects,
};
