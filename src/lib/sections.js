export const SECTIONS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'homelab', label: 'Homelab' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
].map((s, i) => ({ ...s, num: String(i + 1).padStart(2, '0') }));

export const sectionNum = (id) => SECTIONS.find((s) => s.id === id)?.num ?? '';

export function goTo(id) {
  if (window.location.hash.startsWith('#/')) {
    window.location.hash = `#${id}`;
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  history.replaceState(null, '', `#${id}`);
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
