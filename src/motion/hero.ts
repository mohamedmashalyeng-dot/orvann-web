import { gsap } from "./gsap";
import { motion } from "./config";

/**
 * Hero → next section: the picture drifts up and recedes as the hero scrolls away.
 * Scrubbed to native scroll; nothing is pinned and no text moves.
 */
export function createHeroExit(stage: HTMLElement, graphicWrap: HTMLElement): gsap.core.Timeline {
  const { graphicY, graphicScale, graphicOpacity, scrub } = motion.heroExit;

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: stage, start: "top top", end: "bottom top", scrub },
  });
  tl.to(graphicWrap, { yPercent: graphicY, scale: graphicScale, opacity: graphicOpacity }, 0);
  return tl;
}
