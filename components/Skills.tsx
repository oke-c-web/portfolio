import Section from "./Section";
import Reveal from "./Reveal";
import {
  CodeIcon,
  DatabaseIcon,
  LayersIcon,
  SparkIcon,
  TerminalIcon,
} from "./Icons";
import { skillGroups } from "@/lib/site";
import styles from "./Skills.module.css";

const icons: Record<string, React.ReactNode> = {
  "Programming Languages": <CodeIcon size={18} />,
  "Web Development": <LayersIcon size={18} />,
  "Backend Development": <TerminalIcon size={18} />,
  "AI Engineering": <SparkIcon size={18} />,
  "Tools & Technologies": <DatabaseIcon size={18} />,
};

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="02 — Skills"
      title="The tools I actually work with."
      lead="Grouped by where I use them. No proficiency bars or invented percentages — these are the technologies behind the projects below."
    >
      <ul className={styles.grid}>
        {skillGroups.map((group, index) => (
          <Reveal as="li" key={group.title} delay={index * 60} className={styles.card}>
            <div className={styles.cardHead}>
              <span className={styles.icon} aria-hidden="true">
                {icons[group.title] ?? <CodeIcon size={18} />}
              </span>
              <h3 className={styles.cardTitle}>{group.title}</h3>
            </div>
            <p className={styles.cardSummary}>{group.summary}</p>
            <ul className={styles.tags}>
              {group.skills.map((skill) => (
                <li key={skill} className={styles.tag}>
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
