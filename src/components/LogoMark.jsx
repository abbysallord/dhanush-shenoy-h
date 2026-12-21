import { LOGO_TOP, LOGO_BASE } from '../lib/logoPath';

export default function LogoMark({ className = 'logo-mark' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false" fill="currentColor">
      <path d={LOGO_TOP} />
      <path d={LOGO_BASE} fill="var(--text, var(--blog-text))" />
    </svg>
  );
}
