import { LOGO_D, LOGO_TRANSFORM } from '../lib/logoPath';

export default function LogoMark({ className = 'logo-mark' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="6" fill="#002FA7" />
      <path transform={LOGO_TRANSFORM} fill="#ECE5D8" d={LOGO_D} />
    </svg>
  );
}
