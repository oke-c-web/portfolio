import Section from "./Section";
import Reveal from "./Reveal";
import { journey } from "@/lib/site";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="04 — Experience"
      title="Learning journey and training."
      lead="This is training, self-directed learning and project work — not employment history. I'm listing it this way because that's what it honestly is."
    >
      <ol className={styles.timeline}>
        {journey.map((item, index) => (
          <Reveal
            as="li"
            key={item.title}
            delay={index * 60}
            className={styles.item}
          >
            <div className={styles.marker} aria-hidden="true">
              <span className={styles.dot} />
            </div>

            <div className={styles.body}>
              <div className={styles.meta}>
                <span className={styles.kind} data-kind={item.kind}>
                  {item.kind}
                </span>
                <span className={styles.period}>{item.period}</span>
              </div>

              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>

              <ul className={styles.highlights}>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
