import { FiArrowLeft } from 'react-icons/fi';
import './Terms.css';

export default function Now() {
  return (
    <article className="terms-page">
      <div className="container terms-container">
        <div className="terms-top"><a href="/" className="btn btn-line btn-sm"><FiArrowLeft aria-hidden="true" /> Home</a></div>
        <h1 className="sec-title terms-title">What I’m working on <em>now.</em></h1>
        <p className="meta">December 2026 · Mangaluru, India</p>
        <div className="terms-body">
          <section><h2>Anvaya</h2><p>I’m building <a href="/#projects">Shenoy</a>, an assistant for voice calls and chat. I run its backend on a <a href="/#homelab">two-core desktop at home</a>.</p></section>
          <section><h2>Studio bookings</h2><p>I’m looking for an interior design studio to try a <a href="/#services">WhatsApp booking assistant</a> that collects a project brief and schedules an introductory call.</p></section>
          <section><h2>NxtWave</h2><p>Alongside my degree at YSET, I’m working on a website generator that lets clinic staff edit pages through chat and restore earlier versions.</p></section>
        </div>
      </div>
    </article>
  );
}
