import { useRef } from 'react';
import ServerIllustration from './ServerIllustration';
import SectionHead from './SectionHead';
import { HOMELAB } from '../data/portfolioData';
import stats from '../data/homelabStats.json';
import './Experience.css';
import './Homelab.css';

const fmtDate = (s) => new Date(s * 1000).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric' });
const pct = (v, d = 0) => (v == null ? '–' : `${Number(v).toFixed(d)}%`);

function availability() {
  const s = stats.services || [];
  if (!s.length || !stats.monitoring_since || stats.generated_at - stats.monitoring_since < 86400) return null;
  return s.reduce((a, x) => a + x.availability_pct, 0) / s.length;
}

function Spark({ values, label }) {
  if (!values || values.length < 6) return null;
  const w = 160; const h = 36; const max = 100;
  const step = w / (values.length - 1);
  const pts = values.map((v, i) => `${(i * step).toFixed(1)},${(h - (v / max) * h).toFixed(1)}`).join(' ');
  return (
    <figure className="hl-spark">
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label={`${label}, last 24 hours`}>
        <line x1="0" y1={h - 0.5} x2={w} y2={h - 0.5} className="hl-spark-base" />
        <polyline points={pts} className="hl-spark-line" />
      </svg>
      <figcaption className="meta">{label} · 24h</figcaption>
    </figure>
  );
}

function Box({ x, y, w, h = 44, title, sub, strong }) {
  return (
    <g className={strong ? 'hl-node strong' : 'hl-node'}>
      <rect x={x} y={y} width={w} height={h} rx="6" />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" className="hl-t">{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className="hl-s">{sub}</text>}
    </g>
  );
}

const Arrow = ({ d }) => <path d={d} className="hl-edge" markerEnd="url(#hl-arrow)" />;

function Diagram() {
  return (
    <svg className="hl-diagram" viewBox="0 0 480 600" role="img" aria-labelledby="hl-diag-title hl-diag-desc">
      <title id="hl-diag-title">Homelab architecture</title>
      <desc id="hl-diag-desc">
        Users reach the apps through an edge network and an outbound-only tunnel. Inside the server, apps, containers and scheduled jobs
        are watched by health probes and node metrics feeding Prometheus, which drives Grafana dashboards and Alertmanager push alerts.
        Backups land on a separate disk and are pulled to a second machine every six hours.
      </desc>
      <defs>
        <marker id="hl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="hl-arrowhead" />
        </marker>
      </defs>

      <Box x={150} y={8} w={180} title="Users" sub="web, chat, voice calls" />
      <Arrow d="M240 52 V 78" />
      <Box x={90} y={80} w={300} title="Edge network" sub="CDN + outbound-only tunnel" />
      <Arrow d="M240 124 V 160" />

      <rect x="8" y="162" width="464" height="330" rx="10" className="hl-frame" />
      <text x="24" y="186" className="hl-frame-label">HOME SERVER · 2 CORES · 8 GB · 1.5 TB</text>

      <Box x={24} y={200} w={136} h={64} title="Apps" sub="assistant, agents" strong />
      <Box x={172} y={200} w={136} h={64} title="Containers" sub="vault, files" strong />
      <Box x={320} y={200} w={136} h={64} title="Jobs" sub="crawler, alerts" strong />

      <Arrow d="M92 264 V 300" />
      <Arrow d="M240 264 V 300" />
      <Arrow d="M388 264 V 300" />

      <Box x={24} y={302} w={432} h={40} title="Health probes every 60s · node + disk metrics" />
      <Arrow d="M240 342 V 362" />
      <Box x={172} y={364} w={136} title="Prometheus" sub="90-day history" />
      <Arrow d="M172 386 H 162" />
      <Box x={24} y={364} w={136} title="Grafana" sub="private dashboards" />
      <Arrow d="M308 386 H 318" />
      <Box x={320} y={364} w={136} title="Alertmanager" sub="rules, routing" />

      <Box x={24} y={430} w={200} h={44} title="SSD · system" sub="apps + databases" />
      <Box x={236} y={430} w={184} h={44} title="HDD · backups" sub="hourly snapshots" />
      <Arrow d="M224 452 H 234" />

      <Arrow d="M318 474 V 520" />
      <Arrow d="M444 408 V 520" />
      <Box x={248} y={522} w={140} title="Laptop" sub="pulls every 6h" />
      <Box x={396} y={522} w={76} title="Phone" sub="alerts" />
      <text x="24" y="548" className="hl-s hl-left">Admin: private mesh VPN</text>
      <text x="24" y="566" className="hl-s hl-left">SSH keys only, no passwords</text>
    </svg>
  );
}

function ServerDetails({ children }) {
  const animation = useRef(null);

  const toggle = (event) => {
    const details = event.currentTarget.parentElement;
    if (!details.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();

    const opening = !details.open || details.hasAttribute('data-closing');
    const height = details.getBoundingClientRect().height;
    animation.current?.cancel();
    details.open = true;
    details.toggleAttribute('data-closing', !opening);
    const target = opening ? details : event.currentTarget;
    const end = target.getBoundingClientRect().height;
    animation.current = details.animate([{ height: height + 'px' }, { height: end + 'px' }], {
      duration: opening ? 520 : 400,
      easing: 'cubic-bezier(.35, 0, .15, 1)',
    });
    animation.current.onfinish = () => {
      details.open = opening;
      details.removeAttribute('data-closing');
      animation.current = null;
    };
  };

  return (
    <details className="hl-details">
      <summary onClick={toggle}>Architecture and server stats</summary>
      {children}
    </details>
  );
}

export default function Homelab() {
  const avail = availability();
  const w = stats.workloads || {};
  const disks = stats.hardware?.disks || [];
  const figures = [
    { fig: stats.uptime_days != null ? Math.floor(stats.uptime_days) : '–', unit: 'days', label: 'Machine uptime', note: `Longest run: ${Math.floor(stats.longest_uptime_days || 0)} days` },
    avail == null ? { fig: (stats.services || []).length, unit: '', label: 'Services monitored', note: 'Health probes every minute' } : { fig: avail.toFixed(avail === 100 ? 0 : 2), unit: '%', label: 'Health checks passed', note: `${(stats.services || []).length} services, probed every minute since ${fmtDate(stats.monitoring_since || stats.generated_at)}` },
    { fig: (w.services || 0) + (w.containers || 0), unit: '', label: 'Things running', note: `${w.services} services, ${w.containers} containers, ${w.scheduled_jobs} scheduled jobs` },
    { fig: stats.backups?.snapshots_retained ?? '–', unit: '', label: 'Backup snapshots', note: 'Hourly, integrity-checked, 30-day retention' },
  ];

  return (
    <section id="homelab" className="section" aria-labelledby="homelab-title">
      <div className="container">
        <div className="hl-intro">
          <SectionHead
            id="homelab"
            label="Homelab"
            title="A 2013 desktop."
            italic="Running production."
            intro="Shenoy runs on a two-core Pentium at my home in Mangaluru. I monitor the machine with Prometheus, get alerts on my phone and verify every hourly backup."
          />
          <ServerIllustration />
        </div>
        <ServerDetails>
          <p className="meta hl-stamp">Server snapshot · {fmtDate(stats.generated_at)}</p>
          <ul className="hl-figs" aria-label="Server figures">
            {figures.map((f) => (
              <li key={f.label} className="hl-fig">
                <p className="hl-num"><span>{f.fig}</span>{f.unit && <small>{f.unit}</small>}</p>
                <p className="hl-label">{f.label}</p>
                <p className="meta hl-note">{f.note}</p>
              </li>
            ))}
          </ul>

          <div className="hl-grid">
            <div>
              <h3 className="meta hl-sub">Hardware</h3>
              <dl className="hl-spec">
                {HOMELAB.hardware.map((h) => (
                  <div key={h.k} className="hl-spec-row">
                    <dt className="meta">{h.k}</dt>
                    <dd><b>{h.v}</b><span>{h.note}</span></dd>
                  </div>
                ))}
              </dl>

              <h3 className="meta hl-sub">At capture</h3>
              <ul className="hl-now">
                <li><span className="meta">CPU usage</span><b>{pct(stats.cpu_pct_now)}</b></li>
                <li><span className="meta">Memory used</span><b>{pct(stats.mem_used_pct)}</b></li>
                <li><span className="meta">System disk</span><b>{pct(stats.disk_used_pct)}</b></li>
                <li><span className="meta">CPU temp</span><b>{stats.cpu_temp_c != null ? `${stats.cpu_temp_c}°C` : '–'}</b></li>
                <li><span className="meta">Drive health</span><b>{stats.smart_healthy === 1 ? `${disks.length}/${disks.length} pass` : 'check'}</b></li>
              </ul>
              <div className="hl-sparks">
                <Spark values={stats.series_24h?.cpu_pct} label="CPU" />
                <Spark values={stats.series_24h?.mem_pct} label="Memory" />
              </div>
            </div>

            <figure className="hl-diagram-wrap">
              <Diagram />
              <figcaption className="meta">How a request, a metric and a backup move through the box</figcaption>
            </figure>
          </div>

          <h3 className="meta hl-sub hl-sub-wide">What it runs</h3>
          <ol className="log log-compact">
            {HOMELAB.workloads.map((x) => (
              <li key={x.title} className="log-row">
                <div className="log-when"><p className="meta log-type">{x.kind}</p></div>
                <div className="log-body">
                  <h4 className="log-title">{x.title}</h4>
                  <p className="hl-desc">{x.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="hl-foot">
            <ul className="chip-list" aria-label="Operated with">
              {HOMELAB.ops.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>

          </div>
        </ServerDetails>
      </div>
    </section>
  );
}
