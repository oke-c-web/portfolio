import type { ReactNode } from "react";

import Reveal from "./Reveal";
import styles from "./Section.module.css";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
  /** Adds the hairline separator above the section. */
  divider?: boolean;
};

/**
 * Shared section shell: consistent vertical rhythm, heading block and anchor id.
 * Every section of the site is built on this so spacing never drifts.
 */
export default function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className,
  divider = true,
}: SectionProps) {
  const sectionClass = ["section", divider ? "sectionDivider" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} className={sectionClass} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal className={styles.header}>
          <span className="eyebrow">{eyebrow}</span>
          <h2 id={`${id}-title`} className="sectionTitle">
            {title}
          </h2>
          {lead ? <p className="sectionLead">{lead}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
