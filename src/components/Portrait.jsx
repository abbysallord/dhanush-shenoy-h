import { useEffect, useRef } from 'react';
import './Portrait.css';

const SRC = '/portrait-cutout.png';

function sample(img, n) {
  const c = document.createElement('canvas');
  c.width = n;
  c.height = n;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, n, n);
  const { data } = ctx.getImageData(0, 0, n, n);
  const cells = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4;
      const a = data[i + 3] / 255;
      if (a < 0.04) continue;
      const l = data[i] / 255;
      const v = Math.pow(l, 0.9) * a * 1.05;
      const floor = a > 0.55 ? 0.12 : 0;
      cells.push({ x, y, v: Math.max(v, floor), ox: 0, oy: 0, h: 0 });
    }
  }
  return cells;
}

export default function Portrait() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = window.innerWidth < 640 ? 64 : 84;
    let cells = [];
    let size = 0;
    let dpr = 1;
    let colors = {};
    let pointer = null;
    let raf = 0;
    let start = 0;
    let alive = true;

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      colors = { dot: cs.getPropertyValue('--dot').trim() || '#ece5d8', signal: '#2747ff' };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    };

    const draw = (t) => {
      const cell = size / n;
      const progress = reduce ? 1 : Math.min(1, (t - start) / 1400);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      let moving = progress < 1;
      const R = cell * 10;

      for (const c of cells) {
        const cx = c.x * cell + cell / 2;
        const cy = c.y * cell + cell / 2;
        let tx = 0;
        let ty = 0;
        let th = 0;
        if (pointer) {
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < R && d > 0.001) {
            const f = Math.pow(1 - d / R, 2);
            tx = (dx / d) * f * cell * 1.6;
            ty = (dy / d) * f * cell * 1.6;
            th = f;
          }
        }
        c.ox += (tx - c.ox) * 0.18;
        c.oy += (ty - c.oy) * 0.18;
        c.h += (th - c.h) * 0.18;
        if (Math.abs(tx - c.ox) > 0.05 || Math.abs(ty - c.oy) > 0.05 || Math.abs(th - c.h) > 0.01) moving = true;

        const reveal = Math.min(1, Math.max(0, progress * 1.6 - (c.y / n) * 0.6));
        const r = (cell / 2) * c.v * reveal * (1 + c.h * 0.35);
        if (r < 0.3) continue;
        ctx.fillStyle = c.h > 0.15 ? colors.signal : colors.dot;
        ctx.beginPath();
        ctx.arc(cx + c.ox, cy + c.oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (moving && alive) raf = requestAnimationFrame(draw);
      else raf = 0;
    };

    const kick = () => {
      if (!raf && alive) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      if (reduce) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      kick();
    };
    const onLeave = () => { pointer = null; kick(); };
    const onTheme = () => { readColors(); kick(); };

    const img = new Image();
    img.onload = () => {
      if (!alive) return;
      cells = sample(img, n);
      readColors();
      resize();
      start = performance.now();
      kick();
    };
    img.src = SRC;

    const ro = new ResizeObserver(() => { resize(); kick(); });
    ro.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    window.addEventListener('themechange', onTheme);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('themechange', onTheme);
    };
  }, []);

  return (
    <figure className="portrait">
      <canvas
        ref={canvasRef}
        className="portrait-canvas"
        role="img"
        aria-label="Portrait of Dhanush Shenoy H, drawn as a halftone of dots"
      />
      <figcaption className="portrait-caption meta">
        <span>Fig. 01</span>
        <span>Self, in halftone</span>
        <span className="portrait-hint" aria-hidden="true">Move your cursor</span>
      </figcaption>
    </figure>
  );
}
