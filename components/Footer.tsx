import { GitHubIcon, LinkedInIcon } from "./Icons";
import { navLinks, siteConfig } from "@/lib/site";
import styles from "./Footer.module.css";

export default function Footer() {
  // Generated at render time, so the notice is never stale.
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <a href="#home" className={styles.name}>
            <span className={styles.mark} aria-hidden="true">
              VA
            </span>
            {siteConfig.name}
          </a>
          <p className={styles.role}>{siteConfig.title}</p>
        </div>

        <nav aria-label="Footer" className={styles.nav}>
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.social}>
          <a
            href={siteConfig.github}
            className={styles.socialLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <GitHubIcon size={17} />
          </a>

          {siteConfig.linkedin ? (
            <a
              href={siteConfig.linkedin}
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedInIcon size={17} />
            </a>
          ) : (
            <span
              className={styles.socialDisabled}
              title="LinkedIn profile coming soon"
              aria-label="LinkedIn profile coming soon"
            >
              <LinkedInIcon size={17} />
            </span>
          )}
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {siteConfig.name}. All rights reserved.
        </p>
        <p className={styles.built}>
          Built with Next.js and TypeScript. Source on{" "}
          <a
            href={siteConfig.github + "/portfolio"}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
