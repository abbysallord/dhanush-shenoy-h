import { useState } from 'react';
import { FiArrowUpRight, FiGithub, FiLock, FiMinus, FiPlus } from 'react-icons/fi';
import SectionHead from './SectionHead';
import { PROJECTS, PROFILE } from '../data/portfolioData';
import './Projects.css';

const host = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

function Specimen({ project, index }) {
  return (
    <article className={`specimen ${index % 2 ? 'flip' : ''}`} aria-labelledby={`proj-${project.id}`}>
      <div className="spec-copy">
        <p className="spec-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</p>
        <p className="meta">{project.subtitle}</p>
        <h3 className="spec-title" id={`proj-${project.id}`}>{project.title}</h3>
        <p className="spec-problem">{project.problem}</p>
        <ul className="spec-points">
          {project.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <ul className="chip-list spec-tags" aria-label="Built with">
          {project.tags.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
        <div className="spec-actions">
          {project.live && (
            <a className="btn btn-solid btn-sm" href={project.live} target="_blank" rel="noreferrer">
              Live demo <FiArrowUpRight aria-hidden="true" /><span className="sr-only"> of {project.title}</span>
            </a>
          )}
          {project.github ? (
            <a className="btn btn-line btn-sm" href={project.github} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" /> GitHub<span className="sr-only"> repository of {project.title}</span>
            </a>
          ) : (
            <span className="meta spec-private"><FiLock aria-hidden="true" /> Private repo</span>
          )}
        </div>
      </div>
      <a className="spec-frame" href={project.live || project.github} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
        <span className="frame-bar meta">
          <span className="frame-dots"><i /><i /><i /></span>
          <span className="frame-url">{host(project.live || project.github)}</span>
          <span className="frame-live">Live</span>
        </span>
        <img src={project.image} alt="" loading="lazy" width="1200" height="750" />
      </a>
    </article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const featured = PROJECTS.filter((p) => p.featured);
  const more = PROJECTS.filter((p) => !p.featured);
  const list = showAll ? [...featured, ...more] : featured;

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead
          id="projects"
          label="Projects"
          title="Things I shipped."
          italic="All of them live."
          intro="Real users, real downloads, real deployments. Click through and try them."
        />
        <div className="specimens">
          {list.map((p, i) => <Specimen key={p.id} project={p} index={i} />)}
        </div>
        <div className="spec-more">
          {more.length > 0 && (
            <button type="button" className="btn btn-line" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
              {showAll ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
              {showAll ? 'Fewer projects' : `${more.length} more project${more.length > 1 ? 's' : ''}`}
            </button>
          )}
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn-line">
            <FiGithub aria-hidden="true" /> Everything on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
