import { useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy, FiSend } from 'react-icons/fi';
import SectionHead from './SectionHead';
import { track } from '@vercel/analytics';
import { PROFILE } from '../data/portfolioData';
import './Contact.css';

const CHANNELS = [
  { label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, '')}` },
  { label: 'LinkedIn', value: 'in/dhanush-shenoy-h', href: PROFILE.linkedin, external: true },
  { label: 'GitHub', value: 'abbysallord', href: PROFILE.github, external: true },
];

export default function Contact({ pilot, onReset }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const subject = pilot ? 'WhatsApp booking pilot' : 'Project enquiry';
  const email = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}`;
  const onEmail = () => track('Email clicked', { placement: 'contact' });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      track('Email copied');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!endpoint) {
      window.location.href = email + '&body=' + encodeURIComponent(form.message);
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, subject }),
      });
      track(res.ok ? 'Enquiry sent' : 'Enquiry failed');
      setStatus(res.ok ? 'sent' : 'error');
      if (res.ok) setForm({ name: '', email: '', message: '' });
    } catch {
      track('Enquiry failed');
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHead
          id="contact"
          label="Contact"
          title={pilot ? 'Let’s talk about your studio.' : 'What can I help with?'}
          intro={pilot
            ? 'How do you handle WhatsApp enquiries today? Tell me where you lose time, and I’ll suggest a first step for your studio.'
            : 'Tell me what you’re building and where you’re stuck. A few sentences are enough.'}
        />

        <div className="contact-grid">
          <div className="contact-main">
            <a className="contact-email" href={email} onClick={onEmail}>{PROFILE.email}</a>
            <div className="contact-email-actions">
              <button type="button" className="btn btn-solid btn-sm" onClick={copy}>
                {copied ? <><FiCheck aria-hidden="true" /> Copied</> : <><FiCopy aria-hidden="true" /> Copy email</>}
              </button>
              <a className="btn btn-line btn-sm" href={email} onClick={onEmail}><FiSend aria-hidden="true" /> Write an email</a>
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

          <div className="contact-form-wrap">
            {status === 'sent' ? (
              <div className="form-done" role="status">
                <p className="form-done-title">Message received.</p>
                <p>I’ll follow up by email.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={onSubmit}>
                {pilot ? (
                  <div className="contact-topic">
                    <strong>{subject}</strong>
                    <button type="button" onClick={onReset}>Change topic</button>
                  </div>
                ) : <p className="meta">Start a conversation</p>}
                {!endpoint && <p className="draft-hint">This opens your email app. Review the draft and send it there.</p>}
                {endpoint && (
                  <>
                    <label className="field">
                      <span className="meta">Name</span>
                      <input name="name" autoComplete="name" value={form.name} onChange={onChange} required />
                    </label>
                    <label className="field">
                      <span className="meta">Email</span>
                      <input name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} required />
                    </label>
                  </>
                )}
                <label className="field">
                  <span className="meta">Message</span>
                  <textarea name="message" rows={4} value={form.message} onChange={onChange} required />
                </label>
                <p className="draft-hint">Please leave out passwords and customer details.</p>
                {status === 'error' && <p className="form-error" role="alert">That did not go through. Please email me directly.</p>}
                <button type="submit" className="btn btn-solid" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : <>{endpoint ? 'Send' : 'Open email draft'} <FiSend aria-hidden="true" /></>}
                </button>
              </form>
            )}
          </div>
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
          <p className="meta">{PROFILE.location}</p>
          <ul className="footer-links meta">
            <li><a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="/resume">Resume</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/terms">Terms</a></li>
            <li><a href="/now">Now</a></li>
          </ul>
          <p className="meta">© {new Date().getFullYear()} Dhanush Shenoy H</p>
        </div>
      </footer>
    </section>
  );
}
