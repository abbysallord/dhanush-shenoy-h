import { FiArrowUpRight } from 'react-icons/fi';
import SectionHead from './SectionHead';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData';
import './Experience.css';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <SectionHead id="education" label="Education" title="Education" italic="& certificates." />
        <ol className="log log-compact">
          {EDUCATION.map(({ period, degree, institution, note }) => (
            <li key={degree} className="log-row">
              <div className="log-when"><p className="meta"><b>{period}</b></p></div>
              <div className="log-body log-inline">
                <div>
                  <h3 className="log-title">{degree}</h3>
                  <p className="log-org">{institution}</p>
                </div>
                <p className="log-score">{note.replace(/^(CGPA|Percentage):\s*/, '')}<span className="meta">{note.split(':')[0]}</span></p>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="sub-head meta">Certificates</h3>
        <ol className="log log-compact">
          {CERTIFICATIONS.map((c) => (
            <li key={c.title} className="log-row">
              <div className="log-when"><p className="meta"><b>{c.year}</b></p></div>
              <div className="log-body log-inline">
                <div>
                  <h4 className="log-title">{c.title}</h4>
                  <p className="log-org">{c.org}</p>
                </div>
                {c.link && (
                  <a className="arrow-link" href={c.link} target="_blank" rel="noreferrer">
                    View <FiArrowUpRight aria-hidden="true" /><span className="sr-only"> certificate: {c.title}</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
