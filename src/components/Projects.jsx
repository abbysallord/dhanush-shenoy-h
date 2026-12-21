import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiArrowUpRight, FiGitMerge, FiGithub } from 'react-icons/fi';
import { track } from '@vercel/analytics';
import SectionHead from './SectionHead';
import { PROJECTS } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  const [active, setActive] = useState(0);
  const browser = useRef(null);
  const tabs = useRef([]);
  const delay = useRef();
  useEffect(() => () => clearTimeout(delay.current), []);

  const select = (index) => {
    clearTimeout(delay.current);
    setActive(index);
  };

  const navigate = (event, index) => {
    const total = PROJECTS.length;
    const next = {
      ArrowDown: (index + 1) % total,
      ArrowRight: (index + 1) % total,
      ArrowUp: (index + total - 1) % total,
      ArrowLeft: (index + total - 1) % total,
      Home: 0,
      End: total - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs.current[next].focus();
  };

  return (
    <section id="projects" className="section products" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead id="projects" label="Projects" title="Selected" italic="work." />
        <div className="project-browser" ref={browser}>
          <div className="project-tabs" role="tablist" aria-label="Selected projects" style={{ '--active': active, '--count': PROJECTS.length }}>
            {PROJECTS.map((p, i) => (
              <button key={p.id} type="button" role="tab" id={'project-' + p.id}
                aria-selected={i === active} aria-controls={'preview-' + p.id} tabIndex={i === active ? 0 : -1}
                ref={node => { tabs.current[i] = node; }}
                onPointerEnter={e => {
                  if (e.pointerType === 'mouse' && !browser.current.querySelector(':focus-visible, .project-preview :focus')) {
                    delay.current = setTimeout(() => select(i), 75);
                  }
                }}
                onPointerLeave={() => clearTimeout(delay.current)}
                onClick={() => select(i)} onFocus={() => select(i)} onKeyDown={e => navigate(e, i)}>
                <span className="meta">{String(i + 1).padStart(2, '0')}</span>
                <span>{p.title}<small>{p.subtitle}</small></span>
                <FiArrowRight aria-hidden="true" />
              </button>
            ))}
          </div>
          {PROJECTS.map((p, i) => (
            <div className="project-preview" key={p.id} role="tabpanel" id={'preview-' + p.id}
              aria-labelledby={'project-' + p.id} hidden={active !== i}>
              <a className="project-screen" href={p.live} tabIndex={-1} aria-label={'Visit ' + p.title}>
                <img src={p.image} loading="lazy" width="1200" height="750" alt={p.title + ' interface'} />
              </a>
              <p>{p.summary}</p>
              <div className="project-links">
                <a className="arrow-link" href={p.live}>{p.package ? 'Website' : 'Try ' + p.title} <FiArrowUpRight aria-hidden="true" /></a>
                {p.package && <a className="arrow-link" href={`https://www.npmjs.com/package/${p.package}`}>npm <FiArrowUpRight aria-hidden="true" /></a>}
                {p.github && <a className="arrow-link" href={p.github}><FiGithub aria-hidden="true" /> GitHub</a>}
                {p.users && <span className="meta">{p.users}</span>}
              </div>
            </div>
          ))}
        </div>
        <div className="project-contribution">
          <FiGitMerge aria-hidden="true" />
          <p><strong>Bill Reminder</strong> I contributed two Supabase access fixes to this open-source app.</p>
          <a className="arrow-link" href="/case-studies/bill-reminder" onClick={() => track('Case study opened', { placement: 'projects' })}>
            Read the case study <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
