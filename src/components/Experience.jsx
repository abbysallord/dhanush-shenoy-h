import SectionHead from './SectionHead';
import { EXPERIENCES } from '../data/portfolioData';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHead id="experience" label="Experience" title="Where I work." italic="What I own." />
        <ol className="log">
          {EXPERIENCES.map(({ period, role, company, companyNote, type, stack, bullets }) => (
            <li key={role} className="log-row">
              <div className="log-when">
                <p className="meta"><b>{period}</b></p>
                <p className="meta log-type">{type}</p>
              </div>
              <div className="log-body">
                <h3 className="log-title">{role}</h3>
                <p className="log-org">{company}{companyNote && <span> · {companyNote}</span>}</p>
                <ul className="log-points">
                  {bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <ul className="chip-list log-tags" aria-label="Built with">
                  {stack.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
