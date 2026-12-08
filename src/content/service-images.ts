import type { ImageAsset, ServiceId } from "./types";

/**
 * One picture per solution for the homepage's solutions section (the layout of ORVANN's mockups,
 * 1 Dec 2026). Strategy, project management, marketing and digital use the pictures of ORVANN's
 * own projects chosen in ORVANN's website update report (Dec 2026): Tucano, INTRO, Al Nour
 * Optical and Eagles Developments. The others reuse ORVANN's work already on the site. Each
 * language gives its own alt text.
 */
const serviceImages: Record<ServiceId, Omit<ImageAsset, "alt">> = {
  strategy: { src: "/work/tucano-2-jet.webp", width: 1728, height: 720 },
  projects: { src: "/images/services/projects-intro.webp", width: 777, height: 324 },
  marketing: { src: "/images/services/marketing-al-nour.webp", width: 1166, height: 486 },
  digital: { src: "/images/services/digital-eagles.webp", width: 1166, height: 486 },
  representation: { src: "/work/tucano-2-company-profile.webp", width: 1600, height: 903 },
  supply: { src: "/work/tucano-2-luggage-tags.webp", width: 1600, height: 873 },
  ecommerce: { src: "/work/eagles-real-estate-development-instagram.webp", width: 1600, height: 873 },
  events: { src: "/media/exhibitions-stage.jpg", width: 1344, height: 616 },
  craft: { src: "/images/craft/oval-boxes.webp", width: 1200, height: 675 },
};

export const serviceImage = (id: ServiceId, alt: string): ImageAsset => ({ ...serviceImages[id], alt });
