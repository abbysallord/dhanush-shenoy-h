import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const labels = [
  ['2 cores', 296, 202, 100],
  ['8 GB RAM', 341, 186, 204],
  ['1.5 TB', 281, 307, 311],
];

export default function ServerIllustration() {
  const ref = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ paused: true })
        .from('.tower', { y: 15, opacity: 0, ease: 'power3.out', duration: .7 })
        .from('.guide path', { strokeDashoffset: 1, stagger: .12, duration: .65 }, .3)
        .from('.guide text', { x: -6, opacity: 0, stagger: .12, duration: .45 }, .6)
        .to('.fan', { rotation: 720, transformOrigin: '50% 50%', duration: 3.5, ease: 'power2.inOut' }, .15);
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          timeline.play();
          observer.disconnect();
        }
      }, { threshold: .2 });
      observer.observe(ref.current);
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, { scope: ref });

  return (
    <svg ref={ref} className="server-print" viewBox="0 0 535 446" role="img" aria-label="Cutaway illustration of my home server with two cores, 8 GB of memory and 1.5 TB of storage">
      <defs>
        <pattern id="mesh" patternUnits="userSpaceOnUse" width="6" height="6">
          <circle cx="3" cy="3" r="1.4" fill="currentColor" />
        </pattern>
        <pattern id="grid" patternUnits="userSpaceOnUse" width="48" height="24">
          <path d="M0 12 24 0l24 12-24 12Z" fill="none" stroke="currentColor" strokeWidth=".65" />
        </pattern>
        <radialGradient id="fade-grid"><stop stopColor="white" /><stop offset="1" stopColor="white" stopOpacity="0" /></radialGradient>
        <mask id="grid-mask"><ellipse cx="232" cy="333" rx="280" ry="115" fill="url(#fade-grid)" /></mask>
      </defs>
      <path fill="url(#grid)" mask="url(#grid-mask)" opacity=".45" d="M0 200h535v246H0z" />
      <g className="tower" stroke="currentColor" fill="var(--bg)" strokeWidth="1.6" strokeLinejoin="round">
        <path fill="var(--signal)" stroke="none" d="m30 313 177-88 167 83-177 89z" opacity=".28" />
        <path d="m89 127 161-80 121 60-161 80z" />
        <path fill="url(#grid)" opacity=".25" d="m89 127 161-80 121 60-161 80z" />
        <g transform="matrix(1 .5 0 1 89 127)">
          <rect width="121" height="200" fill="var(--surface)" />
          <rect x="9" y="10" width="103" height="21" rx="1" />
          <path d="M16 20h72m6 4h10M9 39h103v22H9Z" />
          <circle cx="94" cy="81" r="9" strokeWidth="2" />
          <circle cx="94" cy="81" r="4" stroke="none" fill="var(--accent)" />
          <path d="M14 78h12v5H14zm18 0h12v5H32z" fill="currentColor" />
          <rect x="11" y="101" width="99" height="84" fill="url(#mesh)" stroke="none" />
        </g>
        <g transform="matrix(1 -.5 0 1 210 187)">
          <rect width="161" height="200" />
          <rect x="9" y="9" width="143" height="181" fill="var(--surface)" />
          <rect x="18" y="18" width="125" height="111" rx="3" />
          <path d="M25 118h76l9-9h27m-111 2h68l9-9h34M29 27h25v15m26-15h22l10 10v22" fill="none" opacity=".65" />
          <g transform="translate(77 63)">
            <rect x="-31" y="-31" width="62" height="62" rx="5" />
            <circle r="28" />
            <g className="fan" fill="currentColor" stroke="none">
              {Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M-3-6Q-15-26 3-24L5-18Q0-15 2-6Z" />)}
            </g>
            <circle r="6" />
          </g>
          {[119, 129].map(x => <rect key={x} x={x} y="32" width="5" height="62" fill="var(--accent)" />)}
          {[140, 154, 168].map(y => (
            <g key={y} transform={`translate(20 ${y})`}>
              <rect width="82" height="11" rx="2" />
              <path d="M6 5h5m4 0h5m5 0h5" />
              <circle cx="74" cy="5" r="1.5" fill="currentColor" />
            </g>
          ))}
          <path d="M112 140h30v39h-30z" fill="url(#mesh)" />
        </g>
      </g>
      {labels.map(([text, x, y, end]) => (
        <g className="guide" key={text}>
          <path d={`M${x} ${y} L395 ${end}h22`} stroke="var(--accent)" strokeWidth="1.6" fill="none" pathLength="1" strokeDasharray="1" />
          <circle cx={x} cy={y} r="5" fill="var(--accent)" stroke="var(--bg)" strokeWidth="2" />
          <text x="425" y={end + 6} fill="var(--text)">{text}</text>
        </g>
      ))}
    </svg>
  );
}
