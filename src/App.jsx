import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Homelab from './components/Homelab';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Resume, { ResumeSection } from './components/Resume';
import Contact from './components/Contact';
import Now from './components/Now';
import Terms from './components/Terms';
import SampleReport from './components/SampleReport';
import CaseStudyBillReminder from './components/CaseStudyBillReminder';
import CommandPalette from './components/CommandPalette';
import SectionRail from './components/SectionRail';

export default function App() {
  const [hash, setHash] = useState(window.location.hash || '#/');
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      if (['/terms', '/sample-report', '/case-studies/bill-reminder'].includes(window.location.pathname) && window.location.hash) {
        window.location.replace('/' + window.location.hash);
        return;
      }
      setHash(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const path = window.location.pathname.replace(/\/$/, '');
  const isTermsPage = path === '/terms';
  const isSampleReportPage = path === '/sample-report';
  const isCaseStudyPage = path === '/case-studies/bill-reminder';
  const isPathPage = isTermsPage || isSampleReportPage || isCaseStudyPage;
  const isNowPage = !isPathPage && hash === '#/now';
  const isResumePage = !isPathPage && hash === '#/resume';
  const isHome = !isNowPage && !isResumePage && !isPathPage;

  const meta = isCaseStudyPage
    ? { title: "Case Study: Bill Reminder Security Check — Dhanush Shenoy H", desc: "A Supabase access-rule check of Bill Reminder, an open-source bill reminder app: what was tested, two low-severity findings, and the fixes merged and deployed by the maintainer.", url: "https://www.dshenoyh.in/case-studies/bill-reminder" }
    : isSampleReportPage
    ? { title: "Sample Supabase Leak Report — Dhanush Shenoy H", desc: "A sample access-rule report on StudyBuddy, a deliberately leaky Supabase demo app: findings, evidence, fixes and re-test, exactly as a client receives it.", url: "https://www.dshenoyh.in/sample-report" }
    : isTermsPage
    ? { title: "Terms & Refund Policy — Dhanush Shenoy H", desc: "Terms and refund policy for fixed-price software work by Dhanush Shenoy H: scope, payment, refunds, confidentiality and liability.", url: "https://www.dshenoyh.in/terms" }
    : isResumePage
    ? { title: "Resume — Dhanush Shenoy H", desc: "One-page resume of Dhanush Shenoy H, software engineer and B.Tech CSE (AI) student: experience, projects, skills, education and contact details.", url: "https://www.dshenoyh.in/#/resume" }
    : isNowPage
    ? { title: "Now — Dhanush Shenoy H", desc: "What Dhanush Shenoy H is building, learning, and reading right now.", url: "https://www.dshenoyh.in/#/now" }
    : { title: "Dhanush Shenoy H — Software Engineer & Independent Builder", desc: "Dhanush Shenoy H, B.Tech CSE (AI) student and Software Engineering Intern at NxtWave, building full-stack web apps, developer tools and LLM systems.", url: "https://www.dshenoyh.in/" };

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const id = hash.replace(/^#\/?/, '');
      const target = isHome && id ? document.getElementById(id) : null;
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
      } else if (!isHome || hash === '#/' || hash === '#') {
        window.scrollTo(0, 0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, isHome]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.sec-head, .specimen, .log-row, .ach, .stack-row').forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [hash]);

  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.desc} />
        <meta name="keywords" content="Dhanush Shenoy H, Software Engineer, Full Stack, Supabase, Agentic AI, YSET" />
        <meta name="author" content="Dhanush Shenoy H" />
        <link rel="canonical" href={meta.url} />
        
        {/* OpenGraph */}
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.desc} />
        <meta property="og:image" content="https://www.dshenoyh.in/dhanush-shenoy-h.jpg" />
        <meta property="og:url" content={meta.url} />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.desc} />
        <meta name="twitter:image" content="https://www.dshenoyh.in/dhanush-shenoy-h.jpg" />


        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Dhanush Shenoy H",
            "jobTitle": "Software Engineering Intern",
            "url": "https://www.dshenoyh.in/",
            "alumniOf": {
              "@type": "CollegeOrUniversity",
              "name": "Yenepoya University (YSET)"
            },
            "sameAs": [
              "https://github.com/abbysallord",
              "https://linkedin.com/in/dhanush-shenoy-h"
            ]
          })}
        </script>
      </Helmet>

      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      {isHome && <SectionRail />}
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />

      <main id="main-content" tabIndex={-1}>
        {isCaseStudyPage ? (
          <CaseStudyBillReminder />
        ) : isSampleReportPage ? (
          <SampleReport />
        ) : isTermsPage ? (
          <Terms />
        ) : isNowPage ? (
          <Now />
        ) : isResumePage ? (
          <Resume />
        ) : (
          <>
            <Hero />
            <Projects />
            <Experience />
            <Homelab />
            <About />
            <TechStack />
            <Achievements />
            <Education />
            <ResumeSection />
            <Contact />
          </>
        )}
      </main>

      <Analytics />
      <SpeedInsights />
    </>
  );
}
