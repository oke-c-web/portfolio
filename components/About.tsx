import Section from "./Section";
import Reveal from "./Reveal";
import { aboutFacts, aboutParagraphs } from "@/lib/site";
import styles from "./About.module.css";

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="01 — About"
      title="A developer who learns by building."
      lead="I'm early in my career and honest about it. What I have is consistent practice, projects I can explain in detail, and a habit of finishing what I start."
    >
      <div className={styles.layout}>
        <div className={styles.prose}>
          {aboutParagraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={index * 60}>
              <p className={styles.paragraph}>{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className={styles.side}>
          <div className={styles.factCard}>
            <h3 className={styles.factTitle}>
              <span className="mono">Quick facts</span>
            </h3>
            <dl className={styles.facts}>
              {aboutFacts.map((fact) => (
                <div key={fact.label} className={styles.factRow}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.principles}>
            <h3 className={styles.factTitle}>
              <span className="mono">How I work</span>
            </h3>
            <ul className={styles.principleList}>
              <li>Understand the problem before writing the code.</li>
              <li>Prefer readable solutions over clever ones.</li>
              <li>Leave every project easier for the next person.</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
