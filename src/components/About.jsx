import { FiArrowUpRight } from 'react-icons/fi';
import SectionHead from './SectionHead';
import { ACHIEVEMENTS, PROFILE } from '../data/portfolioData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about" label="About" title="I’m Dhanush Shenoy H." />
        <div className="about-body">
          <div className="about-text">
            <p>I founded Anvaya, a software studio in {PROFILE.location}. I built Shenoy, an AI assistant you can call or message. I also make websites and 3D walkthroughs for businesses.</p>
            <p>I study computer science and AI at YSET. As a software engineering intern at NxtWave, I’m building a tool that turns verified clinic profiles into websites staff can edit by chat.</p>
          </div>
          <div className="about-links">
            <a className="arrow-link" href={ACHIEVEMENTS[0].link}>Buildathon · Top 90 of 75,000 <FiArrowUpRight aria-hidden="true" /></a>
            <a className="arrow-link" href={ACHIEVEMENTS[1].photo}>Student of the Year · 2026 <FiArrowUpRight aria-hidden="true" /></a>
            <a className="arrow-link" href="/now">What I’m working on <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
