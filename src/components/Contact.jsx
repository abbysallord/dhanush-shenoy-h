import { useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy, FiSend } from 'react-icons/fi';
import SectionHead from './SectionHead';
import { useClock } from '../hooks/useClock';
import { PROFILE } from '../data/portfolioData';
import './Contact.css';

const CHANNELS = [
  { label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, '')}` },
  { label: 'LinkedIn', value: 'in/dhanush-shenoy-h', href: PROFILE.linkedin, external: true },
  { label: 'GitHub', value: 'abbysallord', href: PROFILE.github, external: true },
];

export default function Contact() {
  const { time, awake } = useClock();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'sent' : 'error');
      if (res.ok) setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHead
          id="contact"
          label="Contact"
          title="Say hi."
          italic="I reply."
          intro={<>Hire me for fixed-price work: a free 15-minute check of your Supabase access rules, then fixes from $250, done in 48 hours, all in writing (see a <a href="/sample-report">sample report</a>, a <a href="/case-studies/bill-reminder">real case study</a> and the <a href="/terms">terms and refunds</a>). Also open to SDE internships. Email is the fastest way to reach me.</>}
        />

        <div className="contact-grid">
          <div className="contact-main">
            <a className="contact-email" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <div className="contact-email-actions">
              <button type="button" className="btn btn-solid btn-sm" onClick={copy}>
                {copied ? <><FiCheck aria-hidden="true" /> Copied</> : <><FiCopy aria-hidden="true" /> Copy email</>}
              </button>
              <a className="btn btn-line btn-sm" href={`mailto:${PROFILE.email}`}><FiSend aria-hidden="true" /> Write an email</a>
              <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
            </div>
            <ul className="channels">
              {CHANNELS.map((c) => (
                <li key={c.label}>
                  <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    <span className="meta">{c.label}</span>
                    <span className="channel-value">{c.value}</span>
                    {c.external && <FiArrowUpRight aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {endpoint && (
            <div className="contact-form-wrap">
              {status === 'sent' ? (
                <div className="form-done" role="status">
                  <p className="form-done-title">Message received.</p>
                  <p>Thank you. I will get back to you soon.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={onSubmit}>
                  <p className="meta">Or leave a note here</p>
                  <label className="field">
                    <span className="meta">Name</span>
                    <input name="name" autoComplete="name" value={form.name} onChange={onChange} required />
                  </label>
                  <label className="field">
                    <span className="meta">Email</span>
                    <input name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} required />
                  </label>
                  <label className="field">
                    <span className="meta">Message</span>
                    <textarea name="message" rows={4} value={form.message} onChange={onChange} required />
                  </label>
                  {status === 'error' && <p className="form-error" role="alert">That did not go through. Please email me directly.</p>}
                  <button type="submit" className="btn btn-line" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : <>Send <FiSend aria-hidden="true" /></>}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <div className="container">
          <p className="footer-ps">
            <span className="ps-chip" aria-hidden="true" />
            <span><span className="meta">P.S.</span> The blue on this page is International Klein Blue. In 1960 Yves Klein
            registered his own formula, because no blue he could buy was good enough. I build software for the same reason.</span>
          </p>
        </div>
        <div className="container footer-inner">
          <p className="meta"><b>{time}</b> IST <span aria-hidden="true">/</span> {awake ? 'Awake' : 'Asleep'} in Mangaluru</p>
          <ul className="footer-links meta">
            <li><a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={PROFILE.resumeUrl} download>Resume</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/terms">Terms</a></li>
            <li><a href="#/now">Now</a></li>
          </ul>
          <p className="meta">© {new Date().getFullYear()} Dhanush Shenoy H</p>
        </div>
      </footer>
    </section>
  );
}
