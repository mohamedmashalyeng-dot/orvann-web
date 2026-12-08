import Image from "next/image";
import { cn } from "@/lib/cn";
import styles from "./DirectionPhoto.module.css";

/**
 * Photography from ORVANN's new direction (NEW DIRCTION boards, Nov 2026), framed with the
 * blue square the boards set in a corner. The images are cut from the boards themselves, at
 * their own (small) size, and stand in until ORVANN supplies the originals
 * (public/images/direction/): they are shown no larger than about their own size, so they stay
 * sharp, and a fine grain gives them a photographic finish.
 */
export const directionPhotos = {
  curve: { src: "/images/direction/curve.webp", width: 472, height: 252 },
  // From ORVANN's website update report (Dec 2026): the homepage hero's spiral staircase, and
  // Egypt and the UAE in one skyline for the About intro.
  spiral: { src: "/images/hero/spiral.webp", width: 1152, height: 480 },
  egyptUae: { src: "/images/about/egypt-uae.webp", width: 1152, height: 480 },
} as const;

export type DirectionPhotoId = keyof typeof directionPhotos;

/** A decorative photo (empty alt): the page's text carries the meaning. */
export function DirectionPhoto({
  photo,
  className,
  sizes = "(min-width: 64em) 30vw, 90vw",
  priority,
}: {
  photo: DirectionPhotoId;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const image = directionPhotos[photo];
  return (
    <span className={cn(styles.frame, className)}>
      <Image
        src={image.src}
        alt=""
        aria-hidden="true"
        width={image.width}
        height={image.height}
        sizes={sizes}
        preload={priority}
        className={styles.image}
      />
      <span className={styles.mark} aria-hidden="true" />
    </span>
  );
}
