import { FiArrowLeft, FiDownload, FiExternalLink } from 'react-icons/fi';
import SectionHead from './SectionHead';
import { PROFILE } from '../data/portfolioData';
import './Resume.css';

export function ResumeSection() {
  return (
    <section id="resume" className="section" aria-labelledby="resume-title">
      <div className="container">
        <SectionHead id="resume" label="Resume" title="Everything above." italic="On one page." />
        <div className="resume-band">
          <a className="resume-sheet" href="#/resume" aria-label="View the resume online">
            <img src="/resume-preview.png" alt="" width="595" height="842" loading="lazy" style={{ height: "auto" }} />
          </a>
          <div className="resume-band-copy">
            <p className="resume-band-text">
              One A4 page. The same facts as this site: experience, projects, education, certifications and achievements.
            </p>
            <p className="meta">PDF · Updated {PROFILE.resumeUpdated}</p>
            <div className="resume-actions">
              <a href={PROFILE.resumeUrl} download className="btn btn-solid">Download resume <FiDownload aria-hidden="true" /></a>
              <a href="#/resume" className="btn btn-line">View online <FiExternalLink aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Resume() {
  return (
    <article className="resume-page">
      <div className="container">
        <div className="resume-top">
          <a href="#/" className="btn btn-line btn-sm"><FiArrowLeft aria-hidden="true" /> Back</a>
          <div className="resume-actions">
            <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-line btn-sm"><FiExternalLink aria-hidden="true" /> Open PDF</a>
            <a href={PROFILE.resumeUrl} download className="btn btn-solid btn-sm"><FiDownload aria-hidden="true" /> Download</a>
          </div>
        </div>
        <h1 className="sec-title resume-title">{PROFILE.name.first} {PROFILE.name.last} <em>— resume.</em></h1>
        <p className="meta">{PROFILE.role} · Updated {PROFILE.resumeUpdated}</p>
        <object data={PROFILE.resumeUrl} type="application/pdf" className="resume-pdf" aria-label="Dhanush Shenoy H resume PDF">
          <p>Your browser cannot show the PDF here. <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">Open the resume PDF</a> or use Download above.</p>
        </object>
      </div>
    </article>
  );
}
