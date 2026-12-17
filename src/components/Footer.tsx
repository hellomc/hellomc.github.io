import { profile } from '../content';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={`${styles.footer} no-print`}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Built with React and Claude · <a href="#built">How this site was built</a>
        </p>
        <a className={styles.top} href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
