import SectionHead from './SectionHead';
import { PROFILE } from '../data/portfolioData';
import './About.css';

const SPEC = [
  ['Based in', 'Mangaluru, India'],
  ['Studying', 'B.Tech CSE (AI), YSET · CGPA 9.05'],
  ['Working', 'Software Engineering Intern, NxtWave'],
  ['Building', 'Shenoy, at my studio Anvaya'],
  ['Open to', 'SDE internships, and fixed-price backend and Supabase security fixes'],
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about" label="About" title="I study AI." italic="I ship software." />
        <div className="about-body">
          <div className="about-text">
            {PROFILE.about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="spec">
            {SPEC.map(([k, v]) => (
              <div key={k} className="spec-row">
                <dt className="meta">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
