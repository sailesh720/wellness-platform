'use client';

import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const saved = localStorage.getItem('mindsync-doctor-theme');
    const initial = saved === 'dark' || saved === 'light'
      ? saved
      : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('mindsync-doctor-theme', next);
    document.documentElement.dataset.theme = next;
  };

  return (
    <button className="theme-btn" onClick={toggle} aria-label="Toggle light and dark mode">
      <span className="theme-dot" />
      {theme === 'dark' ? 'Dark' : 'Light'}
    </button>
  );
}
