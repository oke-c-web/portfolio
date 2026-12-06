import Section from "./Section";
import Reveal from "./Reveal";
import { ArrowUpRight, GitHubIcon } from "./Icons";
import { projects, siteConfig } from "@/lib/site";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="03 — Projects"
      title="Things I've built and shipped."
      lead="Every card links to the real repository. Where a project is deployed, the live link is included too — nothing here is a mock-up."
    >
      <ul className={styles.grid}>
        {projects.map((project, index) => {
          const isFeatured = Boolean(project.featured);
          return (
            <Reveal
              as="li"
              key={project.slug}
              delay={index * 70}
              className={`${styles.card} ${isFeatured ? styles.featured : ""}`}
            >
              <div className={styles.cardTop}>
                <span className={styles.index} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {isFeatured ? (
                  <span className={styles.pill}>Featured</span>
                ) : null}
              </div>

              <h3 className={styles.name}>{project.name}</h3>
              <p className={styles.tagline}>{project.tagline}</p>
              <p className={styles.description}>{project.description}</p>

              {project.repositories?.length ? (
                <div className={styles.repos}>
                  <span className={styles.reposLabel}>Repositories</span>
                  <ul className={styles.repoList}>
                    {project.repositories.map((repo) => (
                      <li key={repo.href}>
                        <a
                          href={repo.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.repoLink}
                        >
                          <GitHubIcon size={14} />
                          {repo.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <ul className={styles.tech} aria-label={`${project.name} technologies`}>
                {project.tech.map((item) => (
                  <li key={item} className={styles.techItem}>
                    {item}
                  </li>
                ))}
              </ul>

              <div className={styles.links}>
                {project.links.map((link) => (
                  <a
                    key={link.href + link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link.primary ? styles.linkPrimary : styles.link}
                  >
                    {link.label}
                    <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            </Reveal>
          );
        })}
      </ul>

      <Reveal delay={80} className={styles.more}>
        <p>
          More repositories, experiments and work in progress live on GitHub.
        </p>
        <a
          href={siteConfig.github}
          className="linkArrow"
          target="_blank"
          rel="noopener noreferrer"
        >
          Browse all repositories
          <ArrowUpRight size={15} />
        </a>
      </Reveal>
    </Section>
  );
}
