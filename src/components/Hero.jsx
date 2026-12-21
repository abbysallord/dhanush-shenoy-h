import { useRef } from 'react';
import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { track } from '@vercel/analytics';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import Portrait from './Portrait';
import './Hero.css';

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      if (window.location.hash && window.location.hash !== '#home') return;
      gsap.timeline({ defaults: { ease: 'power3.out', duration: .85 } })
        .from('.hero-byline, .hero-statement > span', { y: 16, opacity: .55, stagger: .08 }, 0)
        .from('.portrait-disc', { scale: .3, opacity: 0, duration: 1.15, ease: 'expo.out' }, .05)
        .from('.portrait-ink', { clipPath: 'inset(100% 0 0 0)', duration: 1.05, ease: 'power3.inOut' }, .04)
        .from('.hero-bio, .hero-actions, .hero-evidence, .portrait-caption', { y: 12, opacity: .45, stagger: .06 }, .2);
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-byline">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M12 0v24M0 12h24M3.5 3.5l17 17m0-17-17 17" stroke="currentColor" strokeWidth="3" />
            </svg>
            <span>Dhanush Shenoy H</span><span className="byline-rule" /> Founder of Anvaya
          </p>
          <h1 className="hero-statement" id="hero-title">
            <span>I build software</span>
            <span><em>you can talk to.</em></span>
          </h1>
          <p className="hero-bio">
            I built Shenoy, an AI assistant you can call or message on WhatsApp, Instagram and Telegram. I also make developer tools and help small teams automate bookings.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-solid">Explore projects <FiArrowDown aria-hidden="true" /></a>
            <a href={PROJECTS[0].live} className="btn btn-line" onClick={() => track('Shenoy opened', { placement: 'hero' })}>
              Try Shenoy <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <nav className="hero-evidence" aria-label="Find me">
            <a href={PROFILE.github}><FiGithub aria-hidden="true" />GitHub</a>
            <a href={PROFILE.linkedin}><FiLinkedin aria-hidden="true" />LinkedIn</a>
            <a href={`mailto:${PROFILE.email}`} onClick={() => track('Email clicked', { placement: 'hero' })}><FiMail aria-hidden="true" />Email</a>
          </nav>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
