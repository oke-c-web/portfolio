import { ArrowDown, GitHubIcon, LinkedInIcon } from "./Icons";
import ProfilePhoto from "./ProfilePhoto";
import Reveal from "./Reveal";
import { siteConfig } from "@/lib/site";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <Reveal>
            <span className={styles.status}>
              <span className={styles.statusDot} aria-hidden="true" />
              Software Developer · Aspiring AI Engineer
            </span>
          </Reveal>

          <Reveal delay={70}>
            <h1 id="hero-title" className={styles.title}>
              Building Ideas Into{" "}
              <span className={styles.highlight}>Real-World Software.</span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className={styles.intro}>{siteConfig.intro}</p>
          </Reveal>

          <Reveal delay={200}>
            <div className={styles.actions}>
              <a href="#projects" className="btn btnPrimary">
                View My Projects
                <ArrowDown size={16} />
              </a>
              <a href="#contact" className="btn btnGhost">
                Contact Me
              </a>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <div className={styles.socials}>
              <a
                href={siteConfig.github}
                className={styles.social}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={17} />
                github.com/oke-c-web
              </a>

              {siteConfig.linkedin ? (
                <a
                  href={siteConfig.linkedin}
                  className={styles.social}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon size={17} />
                  LinkedIn
                </a>
              ) : (
                <span
                  className={styles.socialDisabled}
                  title="LinkedIn profile coming soon"
                  aria-label="LinkedIn profile coming soon"
                >
                  <LinkedInIcon size={17} />
                  LinkedIn — coming soon
                </span>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={180} className={styles.visual}>
          <ProfilePhoto />
        </Reveal>
      </div>
    </section>
  );
}
