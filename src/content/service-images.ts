import type { ImageAsset, ServiceId } from "./types";

/**
 * One picture per solution for the homepage's solutions section, each captioned as an
 * illustrative image (the layout of ORVANN's mockups, 1 Dec 2026). Strategy uses the photograph
 * from that mockup; the others reuse ORVANN's own work already on the site. Each language gives
 * its own alt text.
 */
const serviceImages: Record<ServiceId, Omit<ImageAsset, "alt">> = {
  strategy: { src: "/images/services/strategy.webp", width: 886, height: 367 },
  projects: { src: "/work/intro.webp", width: 1600, height: 583 },
  marketing: { src: "/work/al-nour-optics.jpg", width: 1344, height: 616 },
  digital: { src: "/work/eagles-real-estate-development-website.webp", width: 1600, height: 872 },
  representation: { src: "/work/tucano-2-company-profile.webp", width: 1600, height: 903 },
  supply: { src: "/work/tucano-2-luggage-tags.webp", width: 1600, height: 873 },
  ecommerce: { src: "/work/eagles-real-estate-development-instagram.webp", width: 1600, height: 873 },
  events: { src: "/media/exhibitions-stage.jpg", width: 1344, height: 616 },
  craft: { src: "/images/craft/oval-boxes.webp", width: 1200, height: 675 },
};

export const serviceImage = (id: ServiceId, alt: string): ImageAsset => ({ ...serviceImages[id], alt });
