import { useRef, useState } from 'react';
import { profile } from '../content';
import { useScrollSpy } from '../hooks/useScrollSpy';
import ThemeToggle from './ThemeToggle';
import styles from './Header.module.css';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
// 'top' is watched too, so no link is current while the hero is in view.
const SPY_IDS = ['top', ...SECTIONS.map((s) => s.id)];
const initials = profile.name
  .split(' ')
  .map((word) => word[0])
  .join('');

export default function Header() {
  const active = useScrollSpy(SPY_IDS);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // The browser does the anchor jump; this moves focus there (FR-02) and closes the mobile menu.
  function go(id: string) {
    if (menu.current?.matches(':popover-open')) menu.current.hidePopover();
    document.getElementById(id)?.focus({ preventScroll: true });
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.brand} href="#top">
          <span className={styles.mark} aria-hidden="true">
            {initials}
          </span>
          <span className={styles.brandName}>{profile.name}</span>
        </a>
        <button
          type="button"
          className={styles.menuButton}
          popoverTarget="site-menu"
          aria-label="Menu"
          aria-expanded={open}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path
              d={open ? 'M5 5l10 10M15 5 5 15' : 'M3 6h14M3 10h14M3 14h14'}
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <div
          id="site-menu"
          ref={menu}
          popover="auto"
          className={styles.panel}
          onToggle={(e) => setOpen(e.newState === 'open')}
        >
          <nav aria-label="Main">
            <ul className={styles.links}>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    className={styles.link}
                    href={`#${s.id}`}
                    aria-current={active === s.id ? 'true' : undefined}
                    onClick={() => go(s.id)}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <a className={styles.resume} href="/resume/Michelle-Adea-Resume.pdf" download>
            <span className={styles.mobileOnly}>Download resume</span>
            <span className={styles.desktopOnly}>Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
}
