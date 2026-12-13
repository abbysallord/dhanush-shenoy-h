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
import CommandPalette from './components/CommandPalette';
import SectionRail from './components/SectionRail';

export default function App() {
  const [hash, setHash] = useState(window.location.hash || '#/');
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const isNowPage = hash === '#/now';
  const isResumePage = hash === '#/resume';
  const isHome = !isNowPage && !isResumePage;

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
        <title>{isResumePage ? "Resume — Dhanush Shenoy H" : isNowPage ? "Now — Dhanush Shenoy H" : "Dhanush Shenoy H — Software Engineer & Independent Builder"}</title>
        <meta name="description" content={isResumePage ? "One-page resume of Dhanush Shenoy H, software engineer and B.Tech CSE (AI) student: experience, projects, skills, education and contact details." : isNowPage ? "What Dhanush Shenoy H is building, learning, and reading right now." : "Dhanush Shenoy H, B.Tech CSE (AI) student and Software Engineering Intern at NxtWave, building full-stack web apps, developer tools and LLM systems."} />
        <meta name="keywords" content="Dhanush Shenoy H, Software Engineer, Full Stack, Supabase, Agentic AI, YSET" />
        <meta name="author" content="Dhanush Shenoy H" />
        <link rel="canonical" href={isResumePage ? "https://www.dshenoyh.in/#/resume" : isNowPage ? "https://www.dshenoyh.in/#/now" : "https://www.dshenoyh.in/"} />
        
        {/* OpenGraph */}
        <meta property="og:title" content={isResumePage ? "Resume — Dhanush Shenoy H" : isNowPage ? "Now — Dhanush Shenoy H" : "Dhanush Shenoy H — Software Engineer & Independent Builder"} />
        <meta property="og:description" content={isResumePage ? "One-page resume of Dhanush Shenoy H, software engineer and B.Tech CSE (AI) student: experience, projects, skills, education and contact details." : isNowPage ? "What Dhanush Shenoy H is building, learning, and reading right now." : "Dhanush Shenoy H, B.Tech CSE (AI) student and Software Engineering Intern at NxtWave, building full-stack web apps, developer tools and LLM systems."} />
        <meta property="og:image" content="https://www.dshenoyh.in/dhanush-shenoy-h.jpg" />
        <meta property="og:url" content={isResumePage ? "https://www.dshenoyh.in/#/resume" : isNowPage ? "https://www.dshenoyh.in/#/now" : "https://www.dshenoyh.in/"} />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={isResumePage ? "Resume — Dhanush Shenoy H" : isNowPage ? "Now — Dhanush Shenoy H" : "Dhanush Shenoy H — Software Engineer & Independent Builder"} />
        <meta name="twitter:description" content={isResumePage ? "One-page resume of Dhanush Shenoy H, software engineer and B.Tech CSE (AI) student: experience, projects, skills, education and contact details." : isNowPage ? "What Dhanush Shenoy H is building, learning, and reading right now." : "Dhanush Shenoy H, B.Tech CSE (AI) student and Software Engineering Intern at NxtWave, building full-stack web apps, developer tools and LLM systems."} />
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
        {isNowPage ? (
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
