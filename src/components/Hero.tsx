import { useState } from 'react';
import { initials, profile } from '../content';
import styles from './Hero.module.css';

// A 1×1 transparent GIF, so phones (where the portrait is hidden) skip the 100 KB photo.
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="top" tabIndex={-1} className={`container ${styles.hero}`}>
      <div>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.headline}>{profile.headline}</p>
        <p className={styles.subtitle}>{profile.subtitle}</p>
        <p className={styles.value}>{profile.tagline}</p>
        <div className={`${styles.actions} no-print`}>
          <a className="button button-primary" href="/resume/Michelle-Adea-Resume.pdf" download>
            <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M10 3v10m-4-4 4 4 4-4M4 16h12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Download resume
          </a>
          <a className="button button-secondary" href="#projects">
            View projects
          </a>
          <a className={`text-link ${styles.contact}`} href="#contact">
            Contact me
            <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M4 10h12m-5-5 5 5-5 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      <div className={`${styles.portrait} no-print`}>
        {profile.photo && !photoFailed ? (
          <picture>
            <source media="(max-width: 1023px)" srcSet={BLANK} />
            <img
              src={profile.photo}
              alt={profile.photoAlt ?? ''}
              width={1200}
              height={1200}
              onError={() => setPhotoFailed(true)}
            />
          </picture>
        ) : (
          <span className={styles.monogram} aria-hidden="true">
            {initials}
          </span>
        )}
      </div>

      <ul className={styles.stats}>
        {profile.stats.map((stat) => (
          <li key={stat.value} className={styles.stat}>
            <p className={styles.statValue}>{stat.value}</p>
            <p className={styles.statLabel}>{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
