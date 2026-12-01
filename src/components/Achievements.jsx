import { FiArrowUpRight } from 'react-icons/fi';
import SectionHead from './SectionHead';
import { ACHIEVEMENTS, LEADERSHIP } from '../data/portfolioData';
import './Achievements.css';
import './Experience.css';

export default function Achievements() {
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-title">
      <div className="container">
        <SectionHead
          id="achievements"
          label="Achievements"
          title="Top 90 of 75,000."
          italic="And more."
        />
        <ul className="ach-grid">
          {ACHIEVEMENTS.map((a) => (
            <li key={a.id} className="ach">
              <div className="ach-figrow">
                <p className="ach-fig"><span>{a.figure}</span><span className="meta">{a.figureNote}</span></p>
                {a.photo && (
                  <a className="ach-photo" href={a.photo} target="_blank" rel="noreferrer">
                    <img src={a.photo} alt={a.photoAlt} width="104" height="130" loading="lazy" />
                  </a>
                )}
              </div>
              <h3 className="ach-title">{a.title}</h3>
              <p className="ach-org">{a.org} · {a.year}</p>
              <p className="ach-desc">{a.desc}</p>
              {a.link && (
                <a className="arrow-link ach-link" href={a.link} target="_blank" rel="noreferrer">
                  Certificate <FiArrowUpRight aria-hidden="true" /><span className="sr-only">: {a.title}</span>
                </a>
              )}
            </li>
          ))}
        </ul>

        <h3 className="lead-head meta">Leadership</h3>
        <ol className="log">
          {LEADERSHIP.map((l) => (
            <li key={l.role} className="log-row">
              <div className="log-when"><p className="meta"><b>{l.period}</b></p></div>
              <div className="log-body">
                <h4 className="log-title">{l.role}</h4>
                <p className="log-org">{l.org}</p>
                <p className="lead-desc">{l.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
