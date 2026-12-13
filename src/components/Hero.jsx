import { useEffect, useState } from 'react';
import { FiArrowDown, FiDownload } from 'react-icons/fi';
import Portrait from './Portrait';
import { useClock } from '../hooks/useClock';
import { PROFILE, STATS } from '../data/portfolioData';
import './Hero.css';

const NOW = [
  'building a clinic website generator at NxtWave',
  'shipping Shenoy, an assistant that lives in your DMs',
  'taking fixed-price Supabase and backend fixes',
];

function useTyped(lines) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [i, setI] = useState(0);
  const [n, setN] = useState(reduce ? lines[0].length : 0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    if (reduce) {
      const id = setInterval(() => setI((v) => (v + 1) % lines.length), 4000);
      return () => clearInterval(id);
    }
    const line = lines[i];
    let delay = del ? 18 : 42;
    if (!del && n === line.length) delay = 2600;
    if (del && n === 0) delay = 300;
    const id = setTimeout(() => {
      if (!del && n === line.length) setDel(true);
      else if (del && n === 0) { setDel(false); setI((v) => (v + 1) % lines.length); }
      else setN((v) => v + (del ? -1 : 1));
    }, delay);
    return () => clearTimeout(id);
  }, [i, n, del, lines, reduce]);

  return reduce ? lines[i] : lines[i].slice(0, n);
}

export default function Hero() {
  const { time, awake } = useClock();
  const typed = useTyped(NOW);
  const [first, ...rest] = `${PROFILE.name.first} ${PROFILE.name.last}`;

  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <div className="container">
        <div className="hero-top">
          <p className="meta hero-clock">
            <b>{time}</b> IST <span aria-hidden="true">/</span> {awake ? 'Awake' : 'Asleep'} <span aria-hidden="true">/</span> {PROFILE.location}
          </p>
          <p className="meta hero-now" aria-live="off">
            <span className="now-dot" aria-hidden="true" />
            Now <span className="hero-typed">{typed}<span className="caret" aria-hidden="true" /></span>
          </p>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-statement">
              I build software<br />
              <em>people actually use</em>
            </p>
            <p className="hero-bio">
              {PROFILE.bio}
            </p>
            <ul className="hero-proof meta" aria-label="Track record">
              {STATS.map((s) => <li key={s.label}><b>{s.value}</b> {s.label}</li>)}
            </ul>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-solid">View projects <FiArrowDown aria-hidden="true" /></a>
              <a href={PROFILE.resumeUrl} download className="btn btn-line">Resume <FiDownload aria-hidden="true" /></a>
            </div>
            <ul className="hero-links meta">
              <li><a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href="#contact">Contact</a></li>
              <li className="hero-kbd">Press <span className="kbd">Ctrl</span><span className="kbd">K</span> to go anywhere</li>
            </ul>
          </div>
          <Portrait />
        </div>

        <h1 className="wordmark" id="hero-name">
          <span className="wm-first">{first}</span>{rest.join('')}
        </h1>
        <p className="hero-role meta">
          <span>{PROFILE.role}</span>
          <span>Full-stack</span>
          <span>Developer tools</span>
          <span>LLM systems</span>
        </p>
      </div>
    </section>
  );
}
