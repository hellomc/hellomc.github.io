import { useEffect, useState } from 'react';

// Returns the id of the last section whose top has passed under the sticky header.
// At the very bottom of the page the last section wins, since it may be too short to reach the top.
export function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

    function update() {
      const root = document.documentElement;
      const atBottom =
        window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 1;
      let current: string | null = null;
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= offset + 1) current = id;
      }
      setActive(atBottom ? ids[ids.length - 1] : current);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [ids]);

  return active;
}
