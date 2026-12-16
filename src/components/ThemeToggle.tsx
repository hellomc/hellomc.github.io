import { useTheme } from '../hooks/useTheme';
import styles from './Header.module.css';

export default function ThemeToggle() {
  const [theme, toggle] = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === 'dark'}
      className={styles.toggle}
      onClick={toggle}
    >
      <span className={styles.toggleLabel}>Dark theme</span>
      <span className={styles.track} aria-hidden="true" />
    </button>
  );
}
