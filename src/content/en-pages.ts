/*
 * Since Dec 2026 the site's pages are built from ORVANN's reference site: their text is in
 * src/content/pages/<lang>/*.html and the header and footer in src/content/chrome.ts. From
 * this content only the site metadata, accessibility labels, the contact form, Careers, the
 * publications and the 404 page are still read; the rest is the earlier site's copy, kept
 * for reference until it is pruned.
 */
import type { SiteContent } from "./types";
import { craftImage } from "./craft-images";
import { supplyImage } from "./supply-images";

/**
 * Inner pages. About, Integrated Solutions (and each solution's page), Contact and the
 * privacy policy are ORVANN's own English copy of 8 Dec 2026, word for word. Elsewhere, [copy] = the site copy supplied by ORVANN
 * (3 Oct 2026); [site] = restated from the matching orvann.com page (inspected 22–23 Sep
 * 2026), grammar lightly tidied; [proposed] = new wording that needs sign-off.
 */
export const enPages: SiteContent["pages"] = {
  // ORVANN's own English copy (8 Dec 2026), word for word, from here to the privacy policy.
  about: {
    meta: {
      title: "About ORVANN | Business Strategy & Development",
      description:
        "ORVANN is a business strategy and development company offering integrated solutions that combine advisory, commercial, creative and digital expertise.",
    },
    intro: {
      label: "About ORVANN",
      title: "A Broader Perspective on Your Business",
      body: [
        "ORVANN is a business strategy and development company offering integrated solutions that combine advisory, commercial, creative and digital expertise to help businesses overcome challenges and make the most of new opportunities.",
      ],
    },
    howWeWork: { label: "How We Work", href: "#about-approach" },
    statement: [
      "Every business has room to grow. Recognising and realising that potential takes more than expertise in a single field.",
      "We believe business success comes not from isolated solutions, but from how those solutions work together towards your goals. That is why we offer a partnership that connects strategic thinking with practical execution and evolves with your business.",
    ],
    approach: {
      title: "We Start Where You Are. We Focus on Where You Want to Go.",
      paragraphs: [
        "What works for another business is not necessarily right for yours.",
        "We begin by listening, exploring your market and understanding what sets your business apart and what holds it back. We connect challenges with opportunities to help you define priorities and identify the solutions worth investing in.",
        "Whether you need to develop one area or bring several solutions together, our starting point is your actual need, not a list of services we want to sell.",
      ],
    },
    value: {
      title: "More Than the Sum of Our Services",
      paragraphs: [
        "What appears to be a marketing challenge may have its roots in customer experience, technology or untapped commercial opportunities.",
      ],
      highlight: "That is where ORVANN makes a difference.",
      after: [
        "We look at how the different parts of your business connect and bring the right disciplines together to develop complementary solutions, rather than treating each challenge in isolation.",
        "We go beyond recommendations, supporting implementation and following progress to provide a partnership that combines strategic clarity with the ability to act.",
      ],
      cta: { label: "Explore Our Integrated Solutions", href: "/services/" },
    },
    expertise: {
      title: "Diverse Expertise. One Shared Goal: Your Growth.",
      paragraphs: [
        "Behind every solution is specialised expertise in business development, project management, marketing, technology, commercial services and creative production.",
        "What sets our approach apart is not simply the range of our expertise, but our ability to bring it together around your needs, giving you a complete perspective when making decisions and executing projects.",
        "As your business evolves, so does our support. ORVANN is a partner that understands what you have achieved and helps you prepare for what comes next.",
      ],
    },
    vision: {
      title: "Our Vision",
      text: "To become a leading model for strategic growth partnerships, uniting expertise and solutions within a shared vision that opens new possibilities for success. We aim to extend our impact from the Arab region to global markets and become a trusted partner in our clients’ growth journeys.",
    },
    mission: {
      title: "Our Mission",
      text: "To help you make better decisions and pursue business opportunities with confidence. We understand your needs, develop innovative and integrated solutions around your goals, and help turn them into practical action that supports your success today and your ambitions tomorrow.",
    },
    commitments: {
      title: "Our Commitment to You",
      items: [
        {
          title: "Your Interests Guide Our Advice",
          text: "We recommend what creates genuine business value, even when the right solution is simpler than the alternatives.",
        },
        {
          title: "Clarity from Day One",
          text: "We define the scope, responsibilities and expected deliverables together, so you know exactly what we will deliver and how we will work.",
        },
        {
          title: "Quality in Every Detail",
          text: "We focus on the suitability of each solution and the quality of its execution, because the smallest details can make a meaningful difference to the outcome.",
        },
        {
          title: "A Partnership That Evolves with You",
          text: "We stay close to your needs, listen to your feedback and adapt to change so that our partnership continues to create value as your business grows.",
        },
      ],
    },
    closing: {
      title: "Every Stage Brings New Opportunities",
      text: "Whether you are starting a business, developing an existing one or exploring a new market, ORVANN helps you see the bigger picture and find the right path towards your ambitions.",
      emphasis: "Let’s talk about your business and explore what we can build together in its next chapter.",
      // Not "Let’s Talk About Your Business": the line above already says it.
      primary: { label: "Book Your Free Discovery Session", href: "/contact-us/#project-form" },
    },
  },

  services: {
    meta: {
      title: "ORVANN Integrated Solutions | Different Expertise, One Connected Approach",
      description:
        "Nine integrated solutions from ORVANN: business strategy, project management, marketing, software and digital solutions, commercial brokerage, supply, e-commerce, events and bespoke craftsmanship.",
    },
    intro: {
      label: "Integrated Solutions",
      title: "Different Expertise. One Connected Approach.",
      lede: "Every business has its own challenges and opportunities, and every stage brings different requirements. At ORVANN, we look at your objectives as a whole to help you identify what your business needs and choose the right solutions.",
    },
    explore: { label: "Explore Our Solutions", href: "#solutions" },
    discuss: { label: "Discuss Your Needs", href: "/contact-us/#project-form" },
    together: {
      title: "Connected Solutions. Greater Possibilities.",
      paragraphs: [
        "Your journey with us may begin with one challenge, only to reveal that achieving your goal requires more than one discipline.",
        "When launching a new business, for example, business strategy, brand development, digital solutions and marketing can work together towards a shared objective rather than as separate efforts.",
      ],
      closing:
        "At ORVANN, we connect services not simply because we can offer them, but because an integrated approach may be the best solution for your business.",
    },
    listTitle: "Explore Our Solutions",
    listIntro: "Whether you need a specialised service or several connected solutions, we bring together the right expertise and work with you to turn it into action that supports your growth.",
    overview: "Service overview",
    exploreService: "Explore Service",
    servicePage: {
      back: "All solutions",
      start: "Book Your Free Discovery Session",
      viewCase: "View the case study",
    },
    families: [
      {
        id: "strategy",
        tagline: "Identify opportunities. Turn them into growth.",
        text: "We study your business, market and challenges to help you evaluate opportunities, develop strategies and choose directions that strengthen competitiveness and support expansion.",
        page: {
          meta: {
            title: "Business Strategy & Development | ORVANN",
            description:
              "Business establishment and development, market entry and expansion strategies, service and commercial opportunity development, and strategic business positioning with ORVANN.",
          },
          title: "Every Ambition Needs a Strategy",
          paragraphs: [
            "Whether you are building a new business, developing an existing one or preparing to enter new markets, the right strategic decisions make all the difference.",
            "At ORVANN, we take a holistic view of your business, helping you identify opportunities, define the right direction and develop solutions aligned with your goals and ambitions.",
          ],
          offerings: {
            title: "How We Support Your Growth",
            items: [
              {
                title: "Business Establishment & Development",
                text: "We help establish the strategic direction of your venture and develop your business to strengthen its market position and capacity for growth.",
              },
              {
                title: "Market Entry & Expansion Strategies",
                text: "We assess opportunities in local and international markets and develop strategies tailored to your business and expansion objectives.",
              },
              {
                title: "Service & Commercial Opportunity Development",
                text: "We help you explore new opportunities, develop your services and strengthen your competitive advantage.",
              },
              {
                title: "Strategic Business Positioning",
                text: "We define your place in the market and reinforce what makes your business distinct, supporting a stronger presence and competitive position.",
              },
            ],
          },
          casesLabel: "Featured Experience",
          cases: [
            {
              client: "Tucano Aircraft",
              title: "From a specialised market to an international presence.",
              paragraphs: [
                "Our partnership with Tucano reflects ORVANN’s approach to long-term strategic collaboration.",
                "We began by developing its market entry strategy and positioning its specialised services, alongside developing its name, brand identity and competitive positioning. Our role expanded to include commercial expansion and international market entry strategies.",
                "As Tucano grew, our partnership continued to develop its global marketing presence, align its identity and communications, and support its participation in international exhibitions.",
              ],
              projects: ["tucano-2"],
              tags: ["Brand Identity", "Marketing Materials", "Digital Presence", "International Exhibitions"],
            },
          ],
          cta: {
            title: "What’s Next for Your Business?",
            text: "You may be facing a new opportunity, a challenge that calls for a fresh perspective or an ambition without a clear path forward.",
            emphasis: "Let’s talk about your business and discover which opportunities are worth pursuing.",
          },
        },
      },
      {
        id: "projects",
        tagline: "From concept to coordinated execution.",
        text: "We help transform your vision into an actionable project, from defining the concept and requirements to coordinating the right solutions, monitoring execution and delivering the agreed outcomes.",
        page: {
          meta: {
            title: "Project Management & Launch | ORVANN",
            description:
              "Project launch management, project realignment and course correction, integrated execution management and transition management with ORVANN.",
          },
          title: "When Timing Matters, You Need a Partner Who Sees the Bigger Picture",
          paragraphs: [
            "Launching a new project or repositioning an existing one takes more than completing tasks. It takes a clear vision that aligns every element of the project.",
            "At ORVANN, we help turn your objectives into reality by managing launch phases, coordinating the right expertise and solutions, and addressing challenges along the way.",
          ],
          offerings: {
            title: "How We Support Your Project",
            items: [
              {
                title: "Project Launch Management",
                text: "We prepare your project for launch by aligning its commercial, marketing, creative and digital requirements within one coordinated vision.",
              },
              {
                title: "Project Realignment & Course Correction",
                text: "When challenges affect your project’s progress, we assess the current situation, identify gaps and help get it back on track.",
              },
              {
                title: "Integrated Execution Management",
                text: "We bring together the disciplines and services your project needs and oversee execution to ensure consistency across deliverables.",
              },
              {
                title: "Transition Management",
                text: "We manage a defined project phase, support the transition to the next stage and hand over completed work to your team once our agreed scope is fulfilled.",
              },
            ],
          },
          casesLabel: "Featured Experience",
          cases: [
            {
              client: "Roshan Masr",
              title: "Three months to realign the launch and introduce INTRO MALL.",
              facts: [
                { label: "Sector", value: "Real Estate Development" },
                { label: "ORVANN Management Period", value: "3 Months" },
                { label: "Project", value: "INTRO MALL — Retail, Administrative & Medical" },
              ],
              paragraphs: [
                "ORVANN managed the launch phase for Roshan Masr and its first development, INTRO MALL, at a critical time that required addressing existing challenges and realigning several elements of the project while preparing for launch.",
                "Over three months, we developed the visual identity while retaining the approved logo, prepared the website, social channels and marketing materials, and managed marketing and advertising campaigns, including outdoor billboards along major routes in Egypt.",
                "Our role also included organising the INTRO MALL launch event and aligning the project’s marketing presence before handing over to Roshan Masr’s internal team at the end of the agreed launch phase.",
              ],
              closing:
                "Three months of integrated management, combining course correction, launch readiness and a structured handover to the next phase.",
              projects: ["roshan-masr", "intro"],
              tags: ["Visual Identity Development", "Website", "Marketing Materials", "Outdoor Campaigns", "Launch Event"],
            },
          ],
          cta: {
            title: "Your Project May Not Need a New Beginning. Just the Right Next Move.",
            text: "Whether you are preparing for a launch or facing challenges in an existing project, we can help assess what this stage requires and identify the right solutions.",
          },
        },
      },
      {
        id: "marketing",
        tagline: "Connecting your brand to market opportunities.",
        text: "We understand your audience, competitors and what makes your business unique, then develop strategies, campaigns, content and creative solutions that strengthen your presence and help you reach the right customers.",
        page: {
          meta: {
            title: "Marketing & Advertising Management | ORVANN",
            description:
              "Marketing strategy and brand development, digital presence, advertising campaigns and digital marketing, creative and marketing production, and integrated marketing management with ORVANN.",
          },
          title: "Your Brand Deserves More Than Visibility",
          paragraphs: [
            "Successful marketing begins with understanding your business and its market, not with an advertising campaign. It is about building a presence that reflects your brand’s value and strengthens its position with your audience.",
            "At ORVANN, we combine strategic thinking, creativity and execution to connect your business objectives with your brand identity, messaging and communication channels across both digital and traditional media.",
          ],
          offerings: {
            title: "How We Strengthen Your Presence",
            items: [
              {
                title: "Marketing Strategy & Brand Development",
                text: "We define your marketing direction and develop your brand positioning and messaging to reflect its identity and differentiate it in the market.",
              },
              {
                title: "Digital Presence Development",
                text: "We establish and develop social platforms and digital channels, ensuring a consistent brand presence across customer touchpoints.",
              },
              {
                title: "Advertising Campaigns & Digital Marketing",
                text: "We plan campaigns, develop content and execute across the right channels to support your marketing objectives and reach your target audience.",
              },
              {
                title: "Creative & Marketing Production",
                text: "We deliver design, content and promotional materials, from visual identities, catalogues and print collateral to outdoor advertising and creative production.",
              },
              {
                title: "Integrated Marketing Management",
                text: "We align online and offline marketing activities and continually develop your brand presence as your business grows.",
              },
            ],
          },
          casesLabel: "Featured Experience",
          cases: [
            {
              client: "Eagles Developments",
              title: "Six months to address challenges and rebuild a marketing presence. An ongoing partnership for growth.",
              facts: [
                { label: "Sector", value: "Real Estate Development" },
                { label: "Rebuilding Phase", value: "6 Months" },
                { label: "Engagement", value: "Ongoing Strategic & Marketing Partnership" },
              ],
              paragraphs: [
                "ORVANN began working with Eagles Developments at a stage that required reorganising its marketing and digital presence, strengthening its brand foundations and establishing a more direct presence in the real estate market.",
                "Over six months, we addressed existing challenges, re-established digital channels and developed the company’s marketing ecosystem, including social media, its website, visual identity, promotional materials and campaigns.",
                "As the partnership continued, we supported the evolution of Eagles Developments’ projects, from VIA to the launches of RIZA 1 and RIZA 2 and the ongoing work on VIA 2.",
                "Our services extended to outdoor campaigns, billboards, catalogues, brochures and events, creating a consistent brand presence across communication channels.",
              ],
              closing:
                "From rebuilding its marketing foundations to supporting project expansion, ORVANN continues to be a strategic partner in Eagles Developments’ growth journey.",
              // ORVANN's editorial note: these highlights go above the gallery.
              highlights: ["6 Months of Rebuilding", "Ongoing Partnership", "Online & Offline Presence"],
              projects: ["eagles-real-estate-development"],
              tags: ["Brand Development", "Digital Platforms", "Websites", "Advertising Campaigns", "Outdoor Advertising", "Print Materials", "Events"],
            },
          ],
          cta: {
            title: "Is Your Brand Reaching Its Full Potential?",
            text: "You may have a distinctive product or a promising project, but your market presence may not yet reflect what it can achieve.",
            emphasis: "Let’s explore how our integrated marketing solutions can strengthen your presence and support your objectives.",
          },
        },
      },
      {
        id: "digital",
        tagline: "Technology built around your business.",
        text: "We design and develop websites, applications, software and digital systems tailored to your business, improving user experience, services and operational efficiency.",
        page: {
          meta: {
            title: "Software Development & Digital Solutions | ORVANN",
            description:
              "Website design and development, custom software and systems, systems and branch integration, e-commerce platforms, and digital optimisation and upgrades with ORVANN.",
          },
          title: "The Technology Your Business Needs. Not Another Off-the-Shelf Solution.",
          paragraphs: [
            "Your business may face challenges in managing information, connecting operations or delivering services more efficiently. The answer is not always a new website or application; it is choosing technology that addresses the actual need.",
            "At ORVANN, we develop digital solutions tailored to your business, combining commercial understanding with technical expertise to overcome challenges and improve customer experience.",
          ],
          offerings: {
            title: "How We Help Your Business Evolve Digitally",
            items: [
              {
                title: "Website Design & Development",
                text: "We design and develop websites that reflect your business identity and present your services and projects professionally, with a focus on user experience and easy access to information.",
              },
              {
                title: "Custom Software & Systems Development",
                text: "We develop tailored systems that address business challenges and connect data and processes according to your operational requirements.",
              },
              {
                title: "Systems & Branch Integration",
                text: "We help integrate systems and information across branches and sales channels to reduce fragmented data and improve operational oversight.",
              },
              {
                title: "E-Commerce Platforms & Sales Solutions",
                text: "We develop online sales platforms and connect them to relevant systems for a more organised and integrated shopping experience.",
              },
              {
                title: "Digital Optimisation & Upgrades",
                text: "You do not always need to start from scratch. The right solution may be resolving technical issues and improving existing systems to meet your current needs.",
              },
            ],
          },
          casesLabel: "Featured Experience",
          cases: [
            {
              client: "Al Nour Optical",
              title: "Technology that addresses a real business challenge.",
              paragraphs: [
                "For Al Nour Optical, ORVANN developed an integrated digital solution to connect inventory and sales and coordinate operations across three retail stores.",
                "The project included a system connecting the stores and their operations, alongside an e-commerce website that brought operational requirements and sales channels into one connected digital ecosystem.",
              ],
              closing: "Software designed around a real commercial need, not simply to introduce new technology.",
              projects: ["al-nour-optics"],
            },
          ],
          sectors: {
            title: "Digital Expertise Across Industries",
            groups: [
              {
                title: "Real Estate Development",
                text: "Website development for real estate companies and projects, including Eagles Developments, Plaza Garden, WEST, Roshen Egypt and RGC.",
              },
              {
                title: "Legal Services",
                text: "Website development for lawyer Sami Al Salmi, tailored to the nature of his legal practice.",
              },
              {
                title: "Commerce & Technology",
                text: "Website development for Al Maarefa Tech, alongside digital solutions and sales systems delivered for the retail sector.",
              },
              {
                title: "International Conferences & Events",
                text: "Digital support and technical problem-solving for marketing team operations at the Egypt International Airshow in El Alamein.",
              },
            ],
            galleryLabel: "Our Work",
            tags: ["Corporate Websites", "Real Estate Websites", "Custom Systems", "E-Commerce Stores", "Digital Event Solutions"],
          },
          cta: {
            title: "Could Technology Solve Your Next Business Challenge?",
            text: "The issue might be a system that no longer meets your needs, disconnected data or a digital experience that does not reflect your business potential.",
            emphasis: "Tell us about the challenge. Together, we can identify the right digital solution.",
          },
        },
      },
      {
        id: "representation",
        tagline: "Opening doors to new partnerships and opportunities.",
        text: "We help you reach potential markets and partners, promote your products and services, and facilitate communication and negotiation to support collaboration and expansion.",
        page: {
          meta: {
            title: "Business Representation & Commercial Brokerage | ORVANN",
            description:
              "Corporate representation, business relationships and partnerships, commercial brokerage, sales management support and start-up representation with ORVANN.",
          },
          title: "Opportunity Goes Beyond Your Business Boundaries",
          paragraphs: [
            "You may have a promising venture or an exceptional service, but reaching the right partners and building effective commercial relationships requires market understanding, expertise and professional representation.",
            "At ORVANN, we help expand your business network, explore opportunities for collaboration and represent your interests with relevant parties in line with your business activities and objectives.",
          ],
          offerings: {
            title: "How We Represent Your Business",
            items: [
              {
                title: "Corporate Representation",
                text: "We represent your company in communications and coordination with organisations, businesses and commercial stakeholders, within the agreed scope and authority.",
              },
              {
                title: "Business Relationships & Partnerships",
                text: "We identify collaboration opportunities and help build professional relationships with potential partners to support business expansion.",
              },
              {
                title: "Commercial Brokerage & Opportunity Facilitation",
                text: "We connect commercial parties, facilitate communication and negotiation, and help you access relevant opportunities for cooperation.",
              },
              {
                title: "Sales Management Support",
                text: "We help develop and organise sales activities, providing oversight and advisory support to improve effectiveness without taking over the permanent internal management of your company.",
              },
              {
                title: "Start-up & New Venture Representation",
                text: "We support companies and ventures during their launch phase by representing their commercial interests and developing external relationships that help establish a credible professional presence.",
              },
            ],
          },
          casesLabel: "Featured Experience",
          cases: [
            {
              client: "WEST Development",
              title: "A trusted representative for an emerging business.",
              facts: [
                { label: "Sector", value: "Real Estate Development" },
                { label: "Engagement", value: "Commercial Representation, Sales Management Support & Business Development" },
              ],
              paragraphs: [
                "WEST Development selected ORVANN as a partner during the establishment of its market presence and business development activities, entrusting our team with representation and commercial communication with external companies and stakeholders.",
                "Our collaboration includes supporting commercial relationships, contributing to sales management and coordinating related activities, alongside advisory services that help WEST strengthen its presence and navigate market opportunities.",
              ],
              closing:
                "A partnership built on trust, giving an emerging company access to commercial and representation expertise without needing to build all those capabilities in-house from the outset.",
              galleryLabel: "Our Work",
              tags: ["Corporate Identity", "Company Materials", "Commercial Presence", "Business Development Activities"],
            },
          ],
          cta: {
            title: "Your Commercial Presence Starts with the Right Representation",
            text: "Whether you are establishing a company, looking for partners or developing commercial relationships, ORVANN helps you access relevant opportunities and represent your business professionally.",
          },
        },
      },
      {
        id: "supply",
        tagline: "Connecting your needs with the right sources.",
        text: "We define supply requirements, explore markets and suppliers, compare options and coordinate procurement and supply in line with your business needs.",
        page: {
          meta: {
            title: "Import, Export & Supply Solutions | ORVANN",
            description:
              "Corporate and project supplies, product research and sourcing, custom product development, manufacturing coordination and post-delivery support with ORVANN.",
          },
          title: "If the Right Product Doesn’t Exist, We Can Help Create It",
          paragraphs: [
            "Not every business requirement can be met by what is already on the market. And not every ready-made product can deliver what you envision.",
            "At ORVANN, we help you access the products and supplies your business needs, whether through sourcing or developing custom solutions that combine concept, design, manufacturing and supply.",
          ],
          highlight: "Our goal is to expand your options beyond what is available and help you find what fits your vision.",
          offerings: {
            title: "How We Meet Your Business Requirements",
            items: [
              {
                title: "Corporate & Project Supplies",
                text: "We provide products and supplies tailored to your project requirements and specifications.",
              },
              {
                title: "Product Research & Sourcing",
                text: "We explore local and international sourcing options to identify solutions that suit your needs.",
              },
              {
                title: "Custom Product Development",
                text: "We turn your ideas and specific requirements into custom products that bring together design, functionality and the identity you want to express.",
              },
              {
                title: "Manufacturing & Production Coordination",
                text: "We coordinate product manufacturing and preparation, paying close attention to detail and the quality of the finished products.",
              },
              {
                title: "Supply & Post-Delivery Support",
                text: "We follow the supply and delivery process and provide follow-up support for client requirements related to the products delivered.",
              },
            ],
          },
          casesLabel: "Featured Experience",
          cases: [
            {
              title: "Custom Supply Solutions for Aviation & International Events",
              facts: [
                { label: "Sector", value: "Aviation & International Exhibitions" },
                { label: "Scope", value: "Concept Development, Manufacturing, Supply & Post-Delivery Support" },
              ],
              paragraphs: [
                "ORVANN contributed marketing materials and products to the Egypt International Airshow in El Alamein, alongside custom supply projects for companies and ventures across different industries.",
                "These projects reflect our experience in meeting diverse requirements and turning ideas into tangible products, from concept development through manufacturing, preparation and supply.",
              ],
              closing:
                "Our approach combines creativity, sourcing expertise and the ability to deliver requirements that go beyond conventional products available in the market.",
              // Supplies for the El Alamein International Airshow (ORVANN's update report, Dec 2026).
              images: [
                supplyImage("airshow-bags-1", "White and black gift bags printed with the El Alamein International Airshow 2026 identity."),
                supplyImage("airshow-bags-2", "A white and a black El Alamein International Airshow 2026 bag with rope handles."),
                supplyImage("airshow-lanyards-1", "White and black lanyards printed with the El Alamein International Airshow identity."),
                supplyImage("airshow-lanyards-2", "A white and a black printed lanyard for the El Alamein International Airshow."),
              ],
              galleryLabel: "Our Work",
              tags: ["Custom Marketing Products", "Exhibition & Event Materials", "Bespoke Manufacturing", "Corporate Supplies"],
            },
          ],
          cta: {
            title: "Have Something Different in Mind? Let’s Make It Possible.",
            text: "Perhaps you need a product with specific requirements, supplies for a project or a custom idea that cannot be fulfilled by an existing solution.",
            emphasis: "Share your vision with us and let’s explore how to turn it into a product that meets your needs.",
          },
        },
      },
      {
        id: "ecommerce",
        tagline: "Turning digital opportunities into connected sales experiences.",
        text: "We develop online sales channels, improve product presentation and shopping experiences, and connect the stages of the buying journey with related services for a smoother customer experience.",
        page: {
          meta: {
            title: "E-Commerce Solutions | ORVANN",
            description:
              "E-commerce store design and development, product organisation and presentation, shopping experience optimisation, operations integration and e-commerce marketing with ORVANN.",
          },
          title: "Take Your Products Further",
          paragraphs: [
            "An online presence is no longer just a way to showcase products. It is an opportunity to develop your business and deliver a more seamless, professional shopping experience.",
            "At ORVANN, we help establish and develop your digital commerce presence, from product presentation and store organisation to improving the shopping journey and aligning it with your business needs.",
          ],
          offerings: {
            title: "How We Help You Sell Online",
            items: [
              {
                title: "E-Commerce Store Design & Development",
                text: "We design and build online stores tailored to your products and aligned with your brand identity.",
              },
              {
                title: "Product Organisation & Presentation",
                text: "We help present your products clearly and attractively, structuring categories and product information so customers can explore them with ease.",
              },
              {
                title: "Shopping Experience Optimisation",
                text: "We focus on intuitive navigation, product selection and checkout to create a smoother shopping experience.",
              },
              {
                title: "Store & Business Operations Integration",
                text: "We develop solutions that connect your online store with inventory, sales and relevant systems according to your operational needs.",
              },
              {
                title: "E-Commerce Marketing Development",
                text: "We can support your store with content, design and digital marketing solutions that help you reach your target audience.",
              },
            ],
          },
          casesLabel: "Featured Experience",
          cases: [
            {
              client: "Al Nour Optical",
              title: "An online shopping experience connected to real-world operations.",
              paragraphs: [
                "As part of the digital solutions developed for Al Nour Optical, ORVANN built an e-commerce website and connected it to a system spanning three retail stores, addressing inventory and sales integration challenges.",
                "The project highlights why an online store should be an integrated part of a business rather than a standalone product showcase.",
              ],
              projects: ["al-nour-optics"],
              galleryLabel: "Our Work",
              tags: ["Store Design", "Product Pages", "Shopping Experience", "Online Sales Interfaces"],
            },
          ],
          cta: {
            title: "Ready to Start Selling Online?",
            text: "Whether you have an existing store or want to launch a new digital sales channel, we can help you identify the right solution for your products and business needs.",
          },
        },
      },
      {
        id: "events",
        tagline: "Create a presence that reflects your brand’s value.",
        text: "We develop event and exhibition concepts around your objectives and audience, bringing design, preparation, promotion and execution together to strengthen your market presence.",
        page: {
          meta: {
            title: "Exhibitions, Conferences & Events Management | ORVANN",
            description:
              "International exhibition management, exhibition stand design and production, launch events, corporate events and conferences, and internal events with ORVANN.",
          },
          title: "Make Every Presence Count",
          paragraphs: [
            "Whether you are preparing for an international exhibition, launching a project or organising a corporate event, a successful experience starts with a clear purpose and attention to every detail.",
            "At ORVANN, we combine planning, creativity and execution to help you deliver a professional experience that reflects your identity and supports your event objectives.",
          ],
          offerings: {
            title: "How We Bring Your Brand to Life",
            items: [
              {
                title: "International Exhibition Management",
                text: "We help plan your participation in specialised exhibitions and coordinate event requirements, preparations, corporate materials and marketing collateral.",
              },
              {
                title: "Exhibition Stand Design & Production",
                text: "We develop creative concepts for exhibition stands and display spaces, overseeing design and production to ensure they reflect your brand identity.",
              },
              {
                title: "Project & Product Launch Events",
                text: "We introduce your new project or product through a launch event that brings together creative concepts, organisation and visual experience.",
              },
              {
                title: "Corporate Events & Conferences",
                text: "We provide planning, coordination and execution solutions for professional events and corporate occasions, tailored to the event and its audience.",
              },
              {
                title: "Internal Events & Employee Experiences",
                text: "We help companies organise internal occasions, recreational activities and celebrations that create memorable experiences and reflect their corporate culture.",
              },
            ],
          },
          casesLabel: "Featured Experience",
          cases: [
            {
              client: "Tucano",
              title: "A consistent presence across international aviation and defence exhibitions.",
              paragraphs: [
                "ORVANN supported Tucano’s presence at a number of specialised international exhibitions through marketing, brand identity and event-related preparations, helping maintain consistency across different events.",
              ],
              list: {
                label: "Featured exhibitions:",
                items: [
                  "EDEX 2023",
                  "Egypt International Airshow 2024",
                  "EDEX 2025",
                  "Egypt International Airshow 2026",
                  "Dubai Airshow",
                ],
              },
              projects: ["tucano-2"],
            },
            {
              client: "Roshan Masr",
              title: "From a real estate project launch to an international exhibition.",
              paragraphs: [
                "ORVANN organised the launch event for INTRO MALL, Roshen Egypt’s first development, as part of its launch management engagement. We also contributed to the company’s participation in Cityscape Global in Riyadh, Saudi Arabia.",
              ],
              projects: ["intro", "roshan-masr"],
            },
            {
              client: "Eagles Developments",
              title: "Events that strengthen both market presence and corporate culture.",
              paragraphs: [
                "Our work with Eagles Developments extended to project launch events, Ramadan iftars and employee recreational activities, reflecting the company’s varied needs across marketing events and internal occasions.",
              ],
              projects: ["eagles-real-estate-development"],
            },
          ],
          cta: {
            title: "Every Event Has a Purpose. Every Detail Makes a Difference.",
            text: "Whether your next occasion is an international exhibition, a project launch or an event bringing your team together, we help turn your idea into a complete, professional experience.",
          },
        },
      },
      {
        id: "craft",
        tagline: "Your vision, crafted into something unique.",
        text: "We create exclusive artworks, decorative pieces and custom products that combine creativity, craftsmanship and quality materials to express your identity and taste.",
        page: {
          meta: {
            title: "Bespoke Artistry & Heritage Craftsmanship | ORVANN",
            description:
              "Exclusive art and object design, precious and decorative metalwork, wood and stone craftsmanship, and Egyptian heritage-inspired designs, fully bespoke with ORVANN.",
          },
          title: "More Than an Object. A Story Crafted to Last.",
          paragraphs: [
            "Some pieces carry a value that goes beyond materials and design. They tell a story of identity, history and artistry that cannot be replicated.",
            "At ORVANN, we reinterpret the authenticity of Egyptian craftsmanship through a contemporary lens, transforming individual visions into exclusive works of art that unite beautiful design, meticulous execution and the richness of heritage.",
            "From gold, silver and copper to wood and stone, each piece is shaped by skilled artisans to capture the character of the person it was created for, with a signature entirely its own.",
          ],
          cover: craftImage("oval-boxes", "Three oval boxes inlaid with mother-of-pearl in geometric and arabesque patterns, on sunlit limestone steps."),
          offerings: {
            title: "Artistry in Every Detail",
            items: [
              {
                title: "Exclusive Art & Object Design",
                text: "We create original artworks and bespoke designs that express your vision and identity, moving beyond conventional forms and mass-produced pieces.",
                image: craftImage("mosaic-boxes", "Two domed boxes clad in a mosaic of mother-of-pearl and abalone with geometric stars, on dark stone."),
              },
              {
                title: "Precious & Decorative Metalwork",
                text: "We produce handcrafted works in gold, silver and copper, with particular attention to artistic detail and the quality of finishing.",
                image: craftImage("brass-plaques", "Two brass plates hand-engraved with Arabic calligraphy and circular ornament, against dark stone."),
              },
              {
                title: "Wood & Stone Craftsmanship",
                text: "We create distinctive pieces that combine the natural beauty of wood and stone with skilled craftsmanship for a unique visual presence.",
                image: craftImage("walnut-abalone", "A walnut box centred on a blue abalone arabesque, framed in mother-of-pearl and inlaid wood bands."),
              },
              {
                title: "Egyptian Heritage-Inspired Design",
                text: "Drawing on the richness of Egyptian civilisation, art and symbolism, we reinterpret traditional elements in works that feel both authentic and contemporary.",
                image: craftImage("lattice-chest", "A floor chest inlaid with mother-of-pearl in star patterns from Egyptian Islamic ornament, in soft light."),
              },
              {
                title: "Fully Bespoke Production",
                text: "From the initial concept and material selection through production and finishing, we craft pieces around the details that make them exceptional.",
                image: craftImage("ivory-set", "A set of five mother-of-pearl boxes in graded sizes, each with its own abalone and brass pattern."),
              },
            ],
          },
          casesLabel: "From Our Studio",
          cases: [
            {
              title: "Where timeless heritage meets the art of detail.",
              paragraphs: [
                "Every piece is an individual creative journey, beginning with an idea and brought to life by craftsmanship that gives it a character of its own.",
                "We believe the value of an exclusive piece lies not only in its rarity, but in the story it tells, the details that distinguish it and the care with which it is made.",
              ],
              images: [
                craftImage("arabesque-oval", "An oval box inlaid with mother-of-pearl, centred on a white arabesque, on limestone."),
                craftImage("rosette-chest", "A footed wooden box inlaid with mother-of-pearl and bone, with star patterns and a rosette on its front."),
                craftImage("inlay-panel", "A wooden panel inlaid with mother-of-pearl eight-pointed stars within a geometric border."),
                craftImage("wooden-boxes", "Four wooden boxes inlaid with mother-of-pearl and abalone in geometric and floral patterns."),
                craftImage("amber-silver", "Six round boxes, three in silvery mother-of-pearl mosaic and three in amber, on steps."),
                craftImage("floral-star", "A mother-of-pearl box centred on star flowers of mother-of-pearl and abalone."),
                craftImage("turquoise-boxes", "A turquoise and amber box beside two boxes in a white star pattern, in sunlight."),
                craftImage("walnut-chests", "Walnut chests with pierced and engraved brass ornament."),
                craftImage("diamond-inlay", "A mother-of-pearl box centred on an abalone checkerboard in a turquoise frame, on linen."),
              ],
              galleryLabel: "Explore Our Exclusive Creations",
              tags: ["Gold & Silver Craftsmanship", "Copperwork", "Wooden Pieces", "Stonework", "Egyptian Heritage-Inspired Designs"],
            },
          ],
          cta: {
            title: "Designed to Stand Apart. Crafted to Last.",
            text: "Whether you are looking for an exclusive artwork, a piece that reflects your identity or a design that has never been realised before, ORVANN gives your vision the opportunity to become a one-of-a-kind work of art.",
            emphasis: "Let’s create something truly unique.",
          },
        },
      },
    ],
  },

  // ORVANN's English contact page (8 Dec 2026). The optional group after the need keeps the
  // CRM's lists (job title, region, timeline and budget), which the copy does not cover.
  contact: {
    meta: {
      title: "Contact ORVANN | Book Your Free Discovery Session",
      description:
        "Planning to launch a project or looking for solutions to business challenges? Start with a free discovery session with ORVANN, with no obligation to proceed.",
    },
    intro: {
      label: "Contact Us",
      title: "Let’s Discover Your Next Growth Opportunity",
      lede: "Are you planning to launch a project, looking for solutions to business challenges or preparing for a new stage of expansion?",
      body: [
        "Start with a free discovery session with ORVANN.",
        "Share your needs and ambitions. Together, we will discuss the challenges and opportunities worth exploring, and how our expertise and integrated solutions can support your next move.",
      ],
    },
    form: {
      title: "Tell Us About Your Business",
      name: "Full Name",
      namePlaceholder: "Enter your full name",
      company: "Company or Project Name",
      companyPlaceholder: "Enter company or project name",
      email: "Email Address",
      emailPlaceholder: "Enter your email address",
      phone: "Phone or WhatsApp Number",
      phonePlaceholder: "Enter your contact number",
      topic: "What Would You Like to Discuss?",
      topicPlaceholder: "Select a topic",
      topics: {
        strategy: "Business Development & Growth Strategies",
        launch: "New Project Launch or Market Expansion",
        marketing: "Marketing & Brand Development",
        digital: "Software Development & Digital Solutions",
        commercial: "Business Partnerships & Commercial Services",
        unsure: "Other or Not Sure Yet",
      },
      need: "Tell Us What You Need",
      needPlaceholder:
        "What challenge are you facing? What would you like to achieve? You don’t need to have the solution in mind. Just tell us what matters to your business.",
      more: "A few more details to help us prepare (optional)",
      jobTitle: "Job Title",
      jobTitles: {
        owner: "Business Owner / Founder",
        ceo: "CEO / General Manager",
        "marketing-head": "Marketing Manager",
        manager: "Department Manager",
        employee: "Employee / Specialist",
        freelancer: "Freelancer",
        student: "Student",
        other: "Other",
      },
      region: "Governorate / Country",
      zones: {
        "greater-cairo": "Greater Cairo",
        "alexandria-coast": "Alexandria & the North Coast",
        delta: "Delta",
        "canal-sinai": "Canal & Sinai",
        "north-upper-egypt": "North Upper Egypt",
        "south-upper-egypt": "South Upper Egypt",
        "red-sea-new-valley": "Red Sea & New Valley",
        gulf: "Gulf",
        "other-countries": "Other Countries",
      },
      regions: {
        cairo: "Cairo",
        giza: "Giza",
        qalyubia: "Qalyubia",
        alexandria: "Alexandria",
        beheira: "Beheira",
        matrouh: "Matrouh",
        sharqia: "Sharqia",
        dakahlia: "Dakahlia",
        gharbia: "Gharbia",
        monufia: "Monufia",
        "kafr-el-sheikh": "Kafr El Sheikh",
        damietta: "Damietta",
        "port-said": "Port Said",
        ismailia: "Ismailia",
        suez: "Suez",
        "north-sinai": "North Sinai",
        "south-sinai": "South Sinai",
        fayoum: "Fayoum",
        "beni-suef": "Beni Suef",
        minya: "Minya",
        assiut: "Assiut",
        sohag: "Sohag",
        qena: "Qena",
        luxor: "Luxor",
        aswan: "Aswan",
        "red-sea": "Red Sea",
        "new-valley": "New Valley",
        saudi: "Saudi Arabia",
        uae: "United Arab Emirates",
        kuwait: "Kuwait",
        qatar: "Qatar",
        bahrain: "Bahrain",
        oman: "Oman",
        "other-country": "Another Country",
      },
      city: "City / Area",
      start: "When do you need to start?",
      timelines: {
        asap: "Immediately",
        month: "Within a Month",
        quarter: "Within 3 Months",
        exploring: "Just Exploring",
      },
      budget: "Estimated Budget Range",
      budgets: {
        "lt-10k": "Under EGP 10,000",
        "10k-50k": "EGP 10,000 – 50,000",
        "50k-200k": "EGP 50,000 – 200,000",
        "gt-200k": "Over EGP 200,000",
        unknown: "Not Decided Yet",
      },
      select: "Select…",
      optional: "(optional)",
      submit: "Book Your Free Discovery Session",
      note: "Your discovery session is free and designed to understand your needs and explore potential collaboration, with no obligation to proceed.",
      sending: "Sending…",
      sentTitle: "Your request has been received.",
      sent: "Thank you for your interest in ORVANN. We’ll review what you’ve shared and get in touch to discuss the next step and arrange a convenient time for your free discovery session.",
      close: "Close",
      failed: "Your request couldn’t be sent. Please try again, or email us at info@orvann.com.",
    },
    direct: {
      title: "Prefer to Get in Touch Directly?",
      email: "Email",
      phone: "Phone or WhatsApp",
    },
  },

  // The intro is the homepage's Our Work copy (ORVANN's English, 8 Dec 2026).
  work: {
    meta: {
      title: "ORVANN’s Work | Different Challenges, Tailored Solutions",
      description:
        "Explore ORVANN’s projects in strategy, project management, marketing, digital solutions, e-commerce, exhibitions and events.",
    },
    intro: {
      label: "Our Work",
      title: "Different challenges. Tailored solutions.",
      lede: "Discover how we bring our expertise together to meet client needs and turn ideas and challenges into practical projects and solutions.",
    },
    filterLabel: "Filter projects",
    all: "All",
    countLabel: (count) => `${count} ${count === 1 ? "project" : "projects"}`,
    empty: "No projects in this category yet.",
  },

  // [copy] section names from the case study template
  caseStudy: {
    back: "All projects",
    services: "Services",
    // [proposed] challenge → role → execution → outcome (24 Oct 2026)
    challenge: "The Challenge",
    role: "ORVANN’s Role",
    execution: "Execution",
    outcome: "Outcome",
    gallery: "From the Work",
    metaTitle: (project) => `${project} Case Study`,
    next: "Next project",
    visitWebsite: "Visit website",
  },

  // [proposed] Careers & Internships. The lists (education, experience, availability,
  // interest and work arrangement) are the CRM's ('applications' in its app/config.php).
  careers: {
    meta: {
      title: "Careers & Internships at ORVANN | Join Our Team",
      description:
        "Apply for job opportunities and internships at ORVANN across strategy, branding, marketing, digital and production. Share your CV and portfolio with our team.",
    },
    tagline: "Let’s build what’s next. Together.",
    label: "Careers & Internships",
    form: {
      title: "Apply to join ORVANN.",
      groups: {
        personal: "Personal Information",
        background: "Education & Experience",
        preferences: "Opportunity & Availability",
        documents: "CV, Portfolio & Profiles",
      },
      name: "Full Name",
      phone: "Mobile Number",
      email: "Email Address",
      region: "Place of Residence",
      city: "City / Area",
      education: "Academic Status",
      educations: { student: "Current Student", graduate: "Graduate" },
      graduationYear: "Graduation Year",
      studyYear: "Current Year of Study",
      studyYears: { 1: "First Year", 2: "Second Year", 3: "Third Year", 4: "Fourth Year", 5: "Fifth Year", 6: "Sixth Year" },
      specialization: "Field of Study / Specialization",
      specializationHint: "For example: Marketing, Graphic Design, Computer Science.",
      experience: "Years of Experience",
      experiences: {
        none: "No Experience Yet",
        "lt-1": "Less than 1 Year",
        "1-3": "1–3 Years",
        "3-5": "3–5 Years",
        "5-plus": "More than 5 Years",
      },
      employment: "Current Employment Status",
      employments: {
        available: "Available Full-Time",
        employed: "Currently Employed Elsewhere",
        freelance: "Working Freelance",
      },
      interest: "Interested In",
      interests: { job: "Job Opportunity", internship: "Internship" },
      arrangements: "Preferred Work Arrangement",
      arrangementsHint: "Select all that apply.",
      arrangementOptions: {
        "full-time": "Full-Time",
        "part-time": "Part-Time",
        remote: "Remote",
      },
      cv: "CV / Résumé",
      cvHint: "Optional. PDF, DOC or DOCX, up to 5 MB.",
      portfolioUrl: "Portfolio Link",
      portfolioFile: "Portfolio File",
      portfolioHint: "A link, a PDF up to 10 MB, or both. Recommended for creative and digital roles.",
      linkedin: "LinkedIn Profile",
      portfolioPlaceholder: "https://",
      linkedinPlaceholder: "https://www.linkedin.com/in/…",
      chooseFile: "Choose File",
      noFile: "No file chosen",
      fileTooLarge: "This file is larger than {mb} MB. Please upload a smaller file.",
      fileType: "This file type is not accepted. Please upload one of the formats listed.",
      arrangementsRequired: "Please select at least one work arrangement.",
      select: "Select…",
      optional: "Optional.",
      consent: {
        before: "By submitting this form, you agree that ORVANN may store and process your application for recruitment purposes, as described in our ",
        link: "Privacy Policy",
        after: ".",
      },
      submit: "Submit Application",
      sending: "Submitting…",
      sentTitle: "Application received!",
      sent: "Thank you for applying to ORVANN. Our team will review your application and contact you if your profile matches a current or upcoming opportunity.",
      close: "Close",
      failed: "Your application could not be submitted. Please try again, or email your CV to info@orvann.com.",
    },
  },

  // ORVANN's English privacy policy (8 Dec 2026), word for word. Confirm with counsel.
  privacy: {
    meta: {
      title: "Privacy Policy | ORVANN",
      description: "How ORVANN handles personal information received through its website and related communication channels.",
    },
    intro: {
      label: "Legal",
      title: "Privacy Policy",
    },
    effective: "Last updated: November 2026",
    sections: [
      {
        heading: "About This Policy",
        paragraphs: [
          "This policy explains how ORVANN handles personal information received through our website and related communication channels, the purposes for which it is used and shared, and how you can contact us about it.",
          "Where your consent is required to process your personal information, we request it separately and clearly, explaining its purpose and your ability to withdraw it.",
        ],
      },
      {
        heading: "Information We Collect",
        paragraphs: ["The information we receive depends on how you interact with us and may include:"],
        list: [
          "Contact information you provide, such as your name, email address and phone number.",
          "Business information you share, such as the client or organisation name, nature of the business and requested service.",
          "The content of messages, enquiries and attachments you send us.",
          "Technical information about your website visit, such as IP address, browser type, device and usage logs, depending on the tools enabled on the website.",
          "Information you make available to us when communicating through third-party platforms, subject to your account settings and the policies of those platforms.",
        ],
        after: ["Please avoid sending sensitive personal information or data unrelated to your request."],
      },
      {
        heading: "How We Use Your Information",
        paragraphs: ["We use information according to the nature of your request and the purpose for which it was collected, including to:"],
        list: [
          "Respond to enquiries and communicate with you about requested services.",
          "Understand your requirements, prepare proposals and follow up on collaboration.",
          "Operate the website and improve its performance, security and user experience.",
          "Fulfil contractual obligations and applicable legal requirements.",
          "Send marketing communications where consent or another appropriate legal basis exists.",
        ],
        after: [
          "Submitting an enquiry or service request does not automatically subscribe you to marketing communications. You can opt out using the available unsubscribe method or by contacting us.",
        ],
      },
      {
        heading: "Information Sharing & Service Providers",
        paragraphs: [
          "We may share necessary information with service providers supporting website operations, communications and business activities, according to the nature of the service and the purpose of processing.",
          "We may also disclose information where required by law or in response to a binding request from a competent authority.",
          "Where using a service provider involves transferring or storing your data outside your country, such processing is subject to applicable legal requirements and appropriate safeguards.",
        ],
      },
      {
        heading: "Cookies & Analytics",
        paragraphs: [
          "Our website may use cookies and similar technologies to enable website functions, remember certain preferences, measure usage or support advertising activities, depending on the tools enabled.",
          "You can manage cookies through your browser settings and the privacy preference tool, where available on the website. Disabling certain essential cookies may affect website functionality.",
          "Where consent is required for analytics or advertising tools, it will be requested before activation, and you will be able to change your preferences later.",
        ],
      },
      {
        heading: "Data Retention",
        paragraphs: [
          "We retain information for as long as necessary to fulfil the purpose for which it was collected, including handling enquiries, maintaining contractual relationships and complying with applicable legal obligations.",
          "Retention periods depend on the nature of the information, the status of the request or relationship, and relevant legal requirements. When information is no longer needed, it is deleted or anonymised unless there is a legal reason to retain it.",
        ],
      },
      {
        heading: "Your Rights & How to Contact Us",
        paragraphs: [
          "Subject to applicable laws, you may request access to, correction or deletion of your personal data, request restrictions on or object to certain uses of your data, and withdraw consent where processing relies on it.",
          "Withdrawing consent does not affect the lawfulness of processing carried out before withdrawal. We may need to verify your identity before fulfilling a request to protect your data against unauthorised access.",
          "For privacy enquiries or requests, contact us at:",
        ],
        list: ["Email: info@orvann.com", "Phone: +20 109 777 2331"],
      },
      {
        heading: "Updates to This Policy",
        paragraphs: [
          "We may update this policy to reflect changes to the website, data processing practices or legal requirements. We will publish the updated version on this page with the date of the latest update and provide additional notice where the nature of the change requires it.",
        ],
      },
    ],
  },

  publicationLink: "Open in a new tab",

  // orvann.com/about-us/company-profile/, /summer-giveaway/, /vip-gifts/ — each embeds a
  // Heyzine flipbook [site]; intros are [proposed].
  publications: [
    {
      slug: "company-profile",
      meta: { title: "Company Profile | ORVANN", description: "The ORVANN company profile, as a flipbook." },
      intro: { label: "Publication", title: "Company profile", lede: "Who we are and what we do, in one document." },
      flipbookUrl: "https://heyzine.com/flip-book/729a5ed198.html",
      frameTitle: "ORVANN Company Profile (flipbook)",
    },
    {
      slug: "summer-giveaway",
      meta: { title: "Summer Giveaway | ORVANN", description: "The ORVANN summer giveaway, as a flipbook." },
      intro: { label: "Publication", title: "Summer giveaway", lede: "Our summer giveaway collection." },
      flipbookUrl: "https://heyzine.com/flip-book/b7caeca1ee.html",
      frameTitle: "ORVANN summer giveaway (flipbook)",
    },
    {
      slug: "vip-gifts",
      meta: { title: "VIP Gifts | ORVANN", description: "The ORVANN VIP gifts collection, as a flipbook." },
      intro: { label: "Publication", title: "VIP gifts", lede: "Corporate and VIP gift ideas from ORVANN." },
      flipbookUrl: "https://heyzine.com/flip-book/a3b8db03b0.html",
      frameTitle: "ORVANN gifts (flipbook)",
    },
  ],

  // The homepage's closing band (8 Dec 2026) closes the pages that have none of their own.
  cta: {
    title: "Let’s Build What’s Next",
    text: "Whether you are planning a new project or developing an existing business, share your ambitions and challenges with us. Together, we can explore opportunities and identify the right next step for your growth.",
    primary: { label: "Let’s Talk About Your Business", href: "/contact-us/#project-form" },
  },
};
