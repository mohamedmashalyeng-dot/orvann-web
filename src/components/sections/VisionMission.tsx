import type { Step } from "@/content";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./VisionMission.module.css";

type Props = {
  vision: Step;
  mission: Step;
  tone?: "tone-base" | "tone-alt" | "tone-tint" | "tone-accent";
  /**
   * "columns": the two statements side by side. "monogram": on ORVANN blue, the monogram
   * on one side and the two statements one under the other on the other (the homepage, after
   * ORVANN's identity refinement, Dec 2026).
   */
  layout?: "columns" | "monogram";
};

/** Vision and mission: a short title over a statement each. */
export function VisionMission({ vision, mission, tone = "tone-alt", layout = "columns" }: Props) {
  const statements = [
    { id: "vision", ...vision },
    { id: "mission", ...mission },
  ];
  const monogram = layout === "monogram";

  return (
    <section
      className={cn(monogram ? "tone-accent" : tone, "section", monogram && styles.feature)}
      aria-labelledby="vision-title mission-title"
    >
      {monogram && (
        <span className={styles.lines} aria-hidden="true">
          <span className={cn(styles.arc, styles.arcLarge)} />
          <span className={cn(styles.arc, styles.arcSmall)} />
        </span>
      )}
      <div className={cn("container", styles.layout, monogram && styles.stacked)}>
        {monogram && (
          <div className={styles.art} aria-hidden="true">
            <span className={styles.monogram} />
          </div>
        )}
        <div className={monogram ? styles.statements : styles.columns}>
          {statements.map((statement) => (
            <Reveal key={statement.id} className={styles.statement}>
              <h2
                id={`${statement.id}-title`}
                className={cn(monogram ? "type-h2" : "type-label", styles.title)}
                data-reveal=""
              >
                {statement.title}
              </h2>
              <p className={styles.text} data-reveal="">
                {statement.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
