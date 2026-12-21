import { useEffect, useMemo, useRef, useState } from 'react';
import { FiArrowRight, FiCopy, FiDownload, FiExternalLink, FiMoon, FiSearch } from 'react-icons/fi';
import { SECTIONS, goTo } from '../lib/sections';
import { toggleTheme } from '../lib/theme';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import './CommandPalette.css';

const open = (url) => window.open(url, '_blank', 'noopener,noreferrer');

function buildItems(notify) {
  return [
    ...SECTIONS.map((s) => ({ id: `s-${s.id}`, group: 'Go to', label: s.label, hint: s.num, keywords: s.id === 'services' ? 'WhatsApp booking pilot work with me' : '', icon: FiArrowRight, run: () => goTo(s.id) })),
    ...PROJECTS.filter((p) => p.live).map((p) => ({ id: `p-${p.id}`, group: 'Projects', label: `Open ${p.title}`, hint: p.subtitle, icon: FiExternalLink, run: () => open(p.live) })),
    { id: 'l-sample', group: 'Actions', label: 'Read the sample report', hint: 'Supabase', icon: FiArrowRight, run: () => { window.location.href = '/sample-report'; } },
    { id: 'a-resume', group: 'Actions', label: 'Download resume', hint: 'PDF', icon: FiDownload, run: () => { const a = document.createElement('a'); a.href = PROFILE.resumeUrl; a.download = ''; a.click(); } },
    { id: 'a-email', group: 'Actions', label: 'Copy email address', hint: PROFILE.email, icon: FiCopy, run: async () => { try { await navigator.clipboard.writeText(PROFILE.email); notify('Email copied'); } catch { window.location.href = `mailto:${PROFILE.email}`; } } },
    { id: 'a-theme', group: 'Actions', label: 'Switch daylight / night', hint: 'T', icon: FiMoon, run: toggleTheme },
    { id: 'l-github', group: 'Elsewhere', label: 'GitHub', hint: 'abbysallord', icon: FiExternalLink, run: () => open(PROFILE.github) },
    { id: 'l-linkedin', group: 'Elsewhere', label: 'LinkedIn', hint: 'in/dhanush-shenoy-h', icon: FiExternalLink, run: () => open(PROFILE.linkedin) },
    { id: 'l-blog', group: 'Elsewhere', label: 'Blog', hint: '/blog', icon: FiArrowRight, run: () => { window.location.href = '/blog'; } },
    { id: 'l-case', group: 'Elsewhere', label: 'Case study: Bill Reminder', hint: 'Supabase security', icon: FiArrowRight, run: () => { window.location.href = '/case-studies/bill-reminder'; } },
    { id: 'l-now', group: 'Elsewhere', label: 'What I am doing now', hint: '/now', icon: FiArrowRight, run: () => { window.location.href = '/now'; } },
  ];
}

function score(item, q) {
  if (!q) return 1;
  const hay = `${item.label} ${item.hint} ${item.group} ${item.keywords || ''}`.toLowerCase();
  if (hay.includes(q)) return 2 + (item.label.toLowerCase().startsWith(q) ? 1 : 0);
  let i = 0;
  for (const ch of hay) if (ch === q[i]) i++;
  return i === q.length ? 1 : 0;
}

export default function CommandPalette({ open: isOpen, setOpen }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef(null);
  const closeRef = useRef(null);
  const listRef = useRef(null);
  const lastFocus = useRef(null);

  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(''), 1800); };
  const items = useMemo(() => buildItems(notify), []);
  const q = query.trim().toLowerCase();
  const results = useMemo(
    () => items.map((it) => ({ it, s: score(it, q) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s).map((r) => r.it),
    [items, q],
  );

  useEffect(() => {
    const onKey = (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((v) => !v); return; }
      if (isOpen) {
        if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
        if (e.key === 'Tab') {
          e.preventDefault();
          if (document.activeElement === inputRef.current) closeRef.current?.focus();
          else inputRef.current?.focus();
        }
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '/') { e.preventDefault(); setOpen(true); return; }
      if (/^[1-9]$/.test(e.key) && SECTIONS[Number(e.key) - 1]) { goTo(SECTIONS[Number(e.key) - 1].id); return; }
      if (e.key.toLowerCase() === 't') toggleTheme();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, setOpen]);

  useEffect(() => {
    if (isOpen) {
      lastFocus.current = document.activeElement;
      setQuery('');
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
    }
  }, [isOpen]);

  useEffect(() => { setActive(0); }, [q]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const run = (item) => {
    setOpen(false);
    setTimeout(() => item.run(), 30);
  };

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (results.length) setActive((v) => Math.min(v + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((v) => Math.max(v - 1, 0)); }
    else if (e.key === 'Enter' && results[active]) { e.preventDefault(); run(results[active]); }
  };

  let lastGroup = '';

  return (
    <>
      {isOpen && (
        <div className="cp-overlay" onPointerDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="cp" role="dialog" aria-modal="true" aria-label="Command menu"
            onMouseDown={event => { if (!event.target.closest('input, button')) event.preventDefault(); }}>
            <div className="cp-input-row">
              <FiSearch aria-hidden="true" />
              <input
                ref={inputRef}
                className="cp-input"
                placeholder="Search or jump to…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="cp-list"
                aria-activedescendant={results[active] ? `cp-${results[active].id}` : undefined}
                aria-autocomplete="list"
              />
              <button type="button" ref={closeRef} className="cp-close" onClick={() => setOpen(false)} aria-label="Esc, close command menu" aria-keyshortcuts="Escape">
                <span className="kbd">Esc</span>
              </button>
            </div>
            <ul className="cp-list" id="cp-list" role="listbox" aria-label="Commands" ref={listRef}>
              {results.length === 0 && <li role="option" aria-disabled="true" aria-selected="false" className="cp-empty meta">Nothing matches. Try “contact”.</li>}
              {results.map((item, i) => {
                const head = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                const Icon = item.icon;
                return (
                  <li key={item.id} role="presentation">
                    {head && <p className="cp-group meta" aria-hidden="true">{head}</p>}
                    <div
                      id={`cp-${item.id}`}
                      role="option"
                      aria-selected={i === active}
                      className="cp-item"
                      onPointerMove={e => { if (e.pointerType === 'mouse') setActive(i); }}
                      onClick={() => run(item)}
                    >
                      <Icon aria-hidden="true" />
                      <span className="cp-label">{item.label}</span>
                      <span className="cp-hint">{item.hint}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="cp-foot meta">
              <span><span className="kbd">↑</span><span className="kbd">↓</span> move</span>
              <span><span className="kbd">↵</span> open</span>
              <span><span className="kbd">Esc</span> close</span>
            </div>
          </div>
        </div>
      )}
      <div className={`cp-toast meta ${toast ? 'show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}
