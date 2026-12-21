import { useEffect, useState } from 'react';

const read = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

export function setTheme(next) {
  document.documentElement.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#F7F4ED' : '#101011');
  try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
  window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
}

export function toggleTheme() {
  setTheme(read() === 'light' ? 'dark' : 'light');
}

export function useTheme() {
  const [theme, set] = useState('light');
  useEffect(() => {
    const on = () => set(read());
    on();
    window.addEventListener('themechange', on);
    return () => window.removeEventListener('themechange', on);
  }, []);
  return theme;
}
