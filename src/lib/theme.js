import { useEffect, useState } from 'react';

const read = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

export function setTheme(next) {
  document.documentElement.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#ECE5D8' : '#100F0D');
  try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
  window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
}

export function toggleTheme() {
  setTheme(read() === 'light' ? 'dark' : 'light');
}

export function useTheme() {
  const [theme, set] = useState(read);
  useEffect(() => {
    const on = () => set(read());
    window.addEventListener('themechange', on);
    return () => window.removeEventListener('themechange', on);
  }, []);
  return theme;
}
