import { FiArrowLeft, FiDownload, FiExternalLink } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';
import './Resume.css';

export default function Resume() {
  return (
    <article className="resume-page">
      <div className="container resume-container">
        <div className="resume-nav-actions">
          <a href="#/" className="resume-back-btn"><FiArrowLeft size={16} />Back to Portfolio</a>
          <div className="action-buttons-group">
            <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="btn-resume-action"><FiExternalLink size={16} />Open PDF</a>
            <a href={PROFILE.resumeUrl} download className="btn-resume-action cta"><FiDownload size={16} />Download Resume</a>
          </div>
        </div>
        <header className="resume-header-block">
          <div>
          <h1 className="resume-name">{PROFILE.name.first} {PROFILE.name.last}</h1>
          <p className="resume-role-subtitle">{PROFILE.role}</p>
          <p className="resume-location">The same one-page resume submitted to NxtWave.</p>
          </div>
        </header>
        <object data={PROFILE.resumeUrl} type="application/pdf" className="resume-pdf" aria-label="Dhanush Shenoy H resume PDF">
          <p>Your browser cannot show the PDF here. <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">Open the resume PDF</a> or use Download Resume above.</p>
        </object>
      </div>
    </article>
  );
}
