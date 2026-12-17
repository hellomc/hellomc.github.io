import { profile } from '../content';
import styles from './Contact.module.css';

const RESUME = '/resume/Michelle-Adea-Resume.pdf';

// Contact by email, LinkedIn and GitHub, plus the one resume download (FR-07, FR-08).
export default function Contact() {
  return (
    <section id="contact" tabIndex={-1} className={`band ${styles.band}`}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Get in touch</h2>
          {/* The mockup leads with "Open to"; the content line starts "Full-time…". */}
          <p className={styles.openTo}>
            Open to {profile.openTo.charAt(0).toLowerCase() + profile.openTo.slice(1)}
          </p>
          <ul className={styles.links}>
            <li>
              <a className={`button ${styles.email}`} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a
                className={`button ${styles.outline}`}
                href={profile.linkedin}
                target="_blank"
                rel="noopener"
              >
                LinkedIn
              </a>
            </li>
            {profile.github && (
              <li>
                <a
                  className={`button ${styles.outline}`}
                  href={profile.github}
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className={`${styles.resume} no-print`}>
          <h3 className={styles.resumeTitle}>Resume</h3>
          <p className={styles.resumeText}>
            Two pages, plain text, built to be read by people and by applicant tracking systems.
          </p>
          <a className={`button button-primary ${styles.download}`} href={RESUME} download>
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
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}
