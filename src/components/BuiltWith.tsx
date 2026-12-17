import styles from './BuiltWith.module.css';

const SPEC = 'https://github.com/hellomc/hellomc.github.io/blob/main/docs/SPEC.md';
const TAGS = ['React', 'GitHub Pages', 'No trackers', 'No cookies'];

// FR-13: the build story in the spec's own words, with a link to the spec.
export default function BuiltWith() {
  return (
    <section id="built" tabIndex={-1} className={`band no-print ${styles.band}`}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className="eyebrow">Behind the site</p>
          <h2>How this site was built</h2>
          <p className={styles.text}>
            I planned and designed this site myself, then built it with Claude. I decided what goes
            on every page and how it looks, and I checked each piece as it came together. It's a
            React app with no trackers or cookies, hosted on GitHub Pages.
          </p>
          <a
            className={`button button-secondary ${styles.cta}`}
            href={SPEC}
            target="_blank"
            rel="noopener"
          >
            Read the build spec <span aria-hidden="true">→</span>
          </a>
        </div>
        <ul className={styles.tags} aria-label="Site facts">
          {TAGS.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
