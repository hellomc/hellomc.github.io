import { profile } from '../content';
import styles from './Footer.module.css';

const SPEC = 'https://github.com/hellomc/hellomc.github.io/blob/main/docs/SPEC.md';

export default function Footer() {
  return (
    <footer className={`${styles.footer} no-print`}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Built with React and Claude ·{' '}
          <a href={SPEC} target="_blank" rel="noopener">
            How this site was built
          </a>
        </p>
        <a className={styles.top} href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
