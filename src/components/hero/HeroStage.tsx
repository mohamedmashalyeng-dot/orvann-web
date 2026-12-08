"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { useMotion, type MotionSetup } from "@/motion/useMotion";

/** The scroll transition; off for reduced motion. The picture no longer tilts with the
 *  pointer: that suited the old project covers, not a photograph. */
const setupHero: MotionSetup<HTMLElement> = ({ gsap, conditions, createHeroExit }, stage) => {
  const graphicWrap = stage.querySelector<HTMLElement>("[data-hero-graphic]");
  if (!graphicWrap) return;

  const mm = gsap.matchMedia();
  mm.add({ motion: conditions.motion }, (context) => {
    const { motion } = context.conditions as { motion: boolean };
    if (!motion) return;
    createHeroExit(stage, graphicWrap);
  });
  return () => mm.revert();
};

/**
 * Client shell for the hero. Renders the <section> (children stay server-rendered) and
 * attaches the hero's scripted motion once the motion runtime has loaded. The entrance
 * itself is CSS, so it runs at first paint without waiting for any of this.
 */
export function HeroStage({ children, ...props }: ComponentPropsWithoutRef<"section">) {
  const stageRef = useRef<HTMLElement>(null);
  useMotion(stageRef, setupHero);

  return (
    <section ref={stageRef} data-hero-stage="" {...props}>
      {children}
    </section>
  );
}
