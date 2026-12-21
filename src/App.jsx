import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Projects from './components/Projects';
import Homelab from './components/Homelab';
import Writing from './components/Writing';
import About from './components/About';
import Contact from './components/Contact';
import Resume from './components/Resume';
import Now from './components/Now';
import Terms from './components/Terms';
import SampleReport from './components/SampleReport';
import CaseStudyBillReminder from './components/CaseStudyBillReminder';
import CommandPalette from './components/CommandPalette';
import SectionRail from './components/SectionRail';
import { PROFILE } from './data/portfolioData';
import { goTo } from './lib/sections';

const fullName = PROFILE.name.first + ' ' + PROFILE.name.last;
const homeUrl = PROFILE.website + '/';
const portraitUrl = homeUrl + 'dhanush-shenoy-h.jpg';
const description = 'Dhanush Shenoy H is the founder of Anvaya in Mangaluru, India. He built Shenoy, an AI assistant for voice and chat, and creates developer tools and booking software.';
const profileSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': homeUrl + '#website',
      url: homeUrl,
      name: fullName,
      publisher: { '@id': homeUrl + '#person' },
    },
    {
      '@type': 'ProfilePage',
      '@id': homeUrl + '#profile',
      url: homeUrl,
      name: fullName,
      description,
      isPartOf: { '@id': homeUrl + '#website' },
      mainEntity: {
        '@type': 'Person',
        '@id': homeUrl + '#person',
        name: fullName,
        url: homeUrl,
        description,
        image: portraitUrl,
        jobTitle: 'Founder',
        worksFor: { '@type': 'Organization', name: 'Anvaya', founder: { '@id': homeUrl + '#person' } },
        sameAs: [PROFILE.github, PROFILE.linkedin],
      },
    },
  ],
};

function Home() {
  const [pilot, setPilot] = useState(false);
  return (
    <>
      <Hero />
      <Projects />
      <Work onPilot={() => setPilot(true)} />
      <Homelab />
      <Writing />
      <About />
      <Contact pilot={pilot} onReset={() => setPilot(false)} />
    </>
  );
}

export const pages = {
  '/': {
    component: Home,
    title: 'Dhanush Shenoy H — Founder of Anvaya · Creator of Shenoy',
    desc: description,
  },
  '/case-studies/bill-reminder': {
    component: CaseStudyBillReminder,
    title: 'Bill Reminder — Two Supabase fixes shipped · Dhanush Shenoy H',
    desc: 'How I checked household isolation in an open-source bill reminder app and delivered two low-severity fixes that the maintainer merged.',
  },
  '/sample-report': {
    component: SampleReport,
    title: 'Sample Supabase access report — Dhanush Shenoy H',
    desc: 'See an example of a Supabase access review, fixes and re-test on StudyBuddy, a fictional app with simulated data.',
  },
  '/terms': {
    component: Terms,
    title: 'Terms and refunds — Dhanush Shenoy H',
    desc: 'Scope, payment, refunds and confidentiality for fixed-price software work by Dhanush Shenoy H.',
  },
  '/now': {
    component: Now,
    title: 'Now — Dhanush Shenoy H',
    desc: 'What I’m working on at Anvaya and NxtWave, from voice assistants to studio bookings.',
  },
  '/resume': {
    component: Resume,
    title: 'Résumé — Dhanush Shenoy H',
    desc: 'Download the one-page résumé of Dhanush Shenoy H, founder of Anvaya and software engineer.',
  },
};

const oldSections = { work: 'projects', experience: 'about', education: 'about', achievements: 'about', skills: 'projects' };

export default function App({ path }) {
  const [analytics, setAnalytics] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { component: Page, title, desc } = pages[path] || pages['/'];
  const url = PROFILE.website + path;

  useEffect(() => {
    setAnalytics(['dshenoyh.in', 'www.dshenoyh.in'].includes(window.location.hostname));
    const navigate = () => {
      const hash = window.location.hash.slice(1);
      if (hash === '/now' || hash === '/resume') window.location.replace(hash);
      else if (hash === '/' || hash === 'resume') window.location.replace(hash === '/' ? '/' : '/resume');
      else if (Object.hasOwn(oldSections, hash)) goTo(oldSections[hash]);
      else if (hash && document.getElementById(hash)) goTo(hash);
    };
    navigate();
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, [path]);

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <meta name="author" content="Dhanush Shenoy H" />
        <link rel="canonical" href={url} />
        <meta property="og:site_name" content={fullName} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:image" content={portraitUrl} />
        <meta property="og:image:alt" content={fullName} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={desc} />
        <meta name="twitter:image" content={portraitUrl} />
        {path === '/' && <script type="application/ld+json">{JSON.stringify(profileSchema)}</script>}
      </Helmet>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      {path === '/' && <SectionRail />}
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
      <main id="main-content" tabIndex={-1}>
        <Page />
      </main>
      {analytics && <><Analytics /><SpeedInsights /></>}
    </>
  );
}
