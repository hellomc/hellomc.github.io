import { profile } from '../content';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" tabIndex={-1} className={`band ${styles.band}`}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className="eyebrow">About</p>
          <h2>A bit about me</h2>
          <p className={styles.bio}>{profile.bioShort}</p>
          <p className={styles.bio}>{profile.bioLong}</p>
          <h3 className={`eyebrow ${styles.beyond}`}>Beyond the resume</h3>
          <ul className={styles.chips}>
            {profile.beyondResume.map((item) => (
              <li key={item} className={styles.chip}>
                {item}
              </li>
            ))}
          </ul>
        </div>
        {/* Decorative (FR-03). A mask recolors the green artwork with the theme's accent. */}
        <div className={`${styles.art} no-print`} aria-hidden="true" />
      </div>
    </section>
  );
}
