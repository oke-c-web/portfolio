import fs from "node:fs";
import path from "node:path";

import styles from "./Hero.module.css";

const CANDIDATES = [
  "profile.jpg",
  "profile.jpeg",
  "profile.png",
  "profile.webp",
  "profile-placeholder.svg",
] as const;

/**
 * Resolves the profile photo at build time.
 *
 * Drop your photograph in `public/images/` as `profile.jpg` (or .jpeg/.png/.webp)
 * and it is picked up automatically on the next build or dev reload — no code
 * change needed. Until then the styled placeholder is used, so the page never
 * ships a broken image.
 */
function resolvePhoto(): { src: string; isPlaceholder: boolean } {
  const imagesDir = path.join(process.cwd(), "public", "images");

  for (const file of CANDIDATES) {
    if (file === "profile-placeholder.svg") break;
    if (fs.existsSync(path.join(imagesDir, file))) {
      return { src: `/images/${file}`, isPlaceholder: false };
    }
  }

  return { src: "/images/profile-placeholder.svg", isPlaceholder: true };
}

export default function ProfilePhoto() {
  const { src, isPlaceholder } = resolvePhoto();

  return (
    <figure className={styles.photoFrame}>
      <div className={styles.photoInner}>
        {/* A plain <img> keeps the photo crisp and dependency-free. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={
            isPlaceholder
              ? "Profile photograph placeholder for Valentine Agu"
              : "Valentine Agu, software developer"
          }
          width={1000}
          height={1250}
          className={styles.photo}
          loading="eager"
          decoding="async"
          data-placeholder={isPlaceholder ? "true" : "false"}
        />
      </div>

      <span className={styles.corner} data-corner="tl" aria-hidden="true" />
      <span className={styles.corner} data-corner="tr" aria-hidden="true" />
      <span className={styles.corner} data-corner="bl" aria-hidden="true" />
      <span className={styles.corner} data-corner="br" aria-hidden="true" />

      <figcaption className={styles.badge}>
        <span className={styles.badgeDot} aria-hidden="true" />
        <span className="mono">Go · Python · FastAPI</span>
      </figcaption>
    </figure>
  );
}
