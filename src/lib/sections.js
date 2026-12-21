export const SECTIONS = [
  { id: 'projects', label: 'Projects', primary: true },
  { id: 'services', label: 'Services' },
  { id: 'homelab', label: 'Homelab', primary: true },
  { id: 'writing', label: 'Writing', primary: true },
  { id: 'about', label: 'About', primary: true },
  { id: 'contact', label: 'Contact' },
].map((s, i) => ({ ...s, num: String(i + 1).padStart(2, '0') }));

export const sectionNum = (id) => SECTIONS.find((s) => s.id === id)?.num ?? '';

export function goTo(id) {
  const el = document.getElementById(id);
  if (!el) {
    window.location.assign(`/#${id}`);
    return;
  }
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  el.scrollIntoView();
  history.replaceState(null, '', `#${id}`);
}
