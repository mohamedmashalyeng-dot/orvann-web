import type { ImageAsset } from "./types";

/**
 * Supplies ORVANN made for the El Alamein International Airshow 2026: bags and lanyards printed
 * with the show's identity (ORVANN's website update report, Dec 2026). For the Import, Export &
 * Supply page. Each language gives its own alt text.
 */
const supplyImages = {
  "airshow-bags-1": { width: 724, height: 543 },
  "airshow-bags-2": { width: 724, height: 543 },
  "airshow-lanyards-1": { width: 724, height: 543 },
  "airshow-lanyards-2": { width: 724, height: 543 },
} as const;

export type SupplyImageId = keyof typeof supplyImages;

export const supplyImage = (id: SupplyImageId, alt: string): ImageAsset => ({
  src: `/images/supply/${id}.webp`,
  alt,
  ...supplyImages[id],
});
