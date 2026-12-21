import LogoMark from './LogoMark';
import { useEffect, useRef, useState } from 'react';
import { FiCommand, FiSun, FiMoon, FiArrowUpRight } from 'react-icons/fi';
import { SECTIONS } from '../lib/sections';
import { toggleTheme, useTheme } from '../lib/theme';
import { track } from '@vercel/analytics';
import './Navbar.css';

export default function Navbar({ onOpenPalette }) {
  const theme = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const toggleRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const media = window.matchMedia('(max-width: 1024px)');
    const onMedia = (e) => { setCompact(e.matches); if (!e.matches) setMenuOpen(false); };
    onMedia(media);
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
    media.addEventListener('change', onMedia);
    return () => {
      window.removeEventListener('scroll', onScroll);
      media.removeEventListener('change', onMedia);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setMenuOpen(false); toggleRef.current?.focus(); } };
    const onDown = (e) => { if (!navRef.current?.contains(e.target)) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [menuOpen]);

  const links = compact ? SECTIONS : SECTIONS.filter((s) => s.primary);

  return (
    <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
      <div className="nav-inner">
        <a className="nav-logo" href="/#home" aria-label="Dhanush Shenoy H, home">
          <LogoMark />
          <span className="logo-name">Dhanush Shenoy H</span>
        </a>

        <ul
          id="primary-navigation"
          className={`nav-links ${menuOpen ? 'open' : ''}`}
          inert={compact && !menuOpen ? '' : undefined}
        >
          {links.map((s) => (
            <li key={s.id}>
              <a href={`/#${s.id}`} onClick={() => setMenuOpen(false)}>
                {compact && <span className="nav-num" aria-hidden="true">{s.num}</span>}{s.label}
              </a>
            </li>
          ))}
          {compact && <li><a href="/blog">All notes ↗</a></li>}
        </ul>

        <div className="nav-tools">
          <button type="button" className="nav-tool nav-palette" onClick={onOpenPalette} aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"} title="Command menu">
            {isMac && <FiCommand size={13} aria-hidden="true" />}
            <span>{isMac ? 'K' : 'Ctrl K'}</span>
            <span className="sr-only">{isMac ? 'Command K' : ''} Open command menu</span>
          </button>
          <button
            type="button"
            className="nav-tool nav-theme"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to daylight theme' : 'Switch to night theme'}
          >
            {theme === 'dark' ? <FiSun aria-hidden="true" size={18} /> : <FiMoon aria-hidden="true" size={18} />}
          </button>
          <a href="/#services" className="nav-tool nav-work" onClick={() => {
            setMenuOpen(false);
            track('Offer opened', { placement: 'navigation' });
          }}>Work with me <FiArrowUpRight aria-hidden="true" /></a>
          <button
            ref={toggleRef}
            type="button"
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            <span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
