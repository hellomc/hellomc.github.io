import { useState } from 'react';

type Theme = 'light' | 'dark';

// index.html sets the first theme before paint; this hook only reads and changes it.
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  );

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage blocked (private mode): the choice lasts for this visit only.
    }
    setTheme(next);
  }

  return [theme, toggle] as const;
}
