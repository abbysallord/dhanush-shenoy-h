import { useEffect, useRef, useState } from 'react';
import { FiCamera, FiGrid } from 'react-icons/fi';
import { useClock } from '../hooks/useClock';
import './Portrait.css';

function printPortrait(canvas, image) {
  const width = canvas.clientWidth;
  if (!width || !image.naturalWidth) return;
  const size = Math.round(width * Math.min(3, Math.max(2, window.devicePixelRatio)));
  if (canvas.width !== size) canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const paper = '#f7f3e9';
  const ink = '#14141b';
  const light = document.documentElement.dataset.theme === 'light';
  const count = Math.max(96, Math.round(width / 3.65));
  const sample = document.createElement('canvas');
  sample.width = sample.height = count;
  const sampler = sample.getContext('2d');
  sampler.imageSmoothingQuality = 'high';
  sampler.drawImage(image, 0, 0, count, count);
  const pixels = sampler.getImageData(0, 0, count, count).data;
  const cell = size / count;

  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = light ? paper : ink;
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = light ? ink : paper;
  ctx.beginPath();
  for (let y = 0; y < count; y++) {
    for (let x = 0; x < count; x++) {
      const i = (y * count + x) * 4;
      if (!pixels[i + 3]) continue;
      const value = Math.min(1, Math.max(0, (pixels[i] - 16) / 225));
      const coverage = light ? 1 - value : value;
      const radius = cell * (Math.sqrt(coverage / Math.PI) + 0.11 * coverage ** 7);
      const cx = (x + (y % 2 ? .75 : .25)) * cell;
      const cy = (y + .5) * cell;
      ctx.moveTo(cx + radius, cy);
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    }
  }
  ctx.fill();
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(image, 0, 0, size, size);
}

export default function Portrait() {
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const [ink, setInk] = useState(64);
  const previousInk = useRef(64);
  const photo = ink === 0;
  const adjustInk = (value) => {
    if (value) previousInk.current = value;
    setInk(value);
  };
  const { time } = useClock();

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    const redraw = () => printPortrait(canvas, image);
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    image.addEventListener('load', redraw);
    window.addEventListener('themechange', redraw);
    return () => {
      observer.disconnect();
      image.removeEventListener('load', redraw);
      window.removeEventListener('themechange', redraw);
    };
  }, []);

  const inspect = (event) => {
    if (event.pointerType !== 'mouse' || photo) return;
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    canvas.style.setProperty('--x', (event.clientX - rect.left) + 'px');
    canvas.style.setProperty('--y', (event.clientY - rect.top) + 'px');
  };

  return (
    <figure className="portrait">
      <div className="portrait-print" data-photo={photo} onPointerMove={inspect}>
        <div className="portrait-disc" aria-hidden="true" />
        <img ref={imageRef} src="/portrait-cutout.webp" width="480" height="480" alt="Dhanush Shenoy H" fetchpriority="high" />
        <div className="portrait-ink">
          <canvas ref={canvasRef} className="portrait-canvas" style={{ opacity: ink / 100 }} aria-hidden="true" />
        </div>
      </div>
      <figcaption className="portrait-caption">
        <span><time suppressHydrationWarning>{time}</time> IST · Mangaluru<span className="portrait-country">, India</span></span>
        <div className="portrait-controls">
          <input type="range" min="0" max="100" step="2" aria-label="Halftone intensity"
            aria-valuetext={ink + '%'} value={ink} onChange={event => adjustInk(event.target.valueAsNumber)} />
          <button type="button" onClick={() => adjustInk(photo ? previousInk.current : 0)}>
            {photo ? <FiGrid aria-hidden="true" /> : <FiCamera aria-hidden="true" />}
            {photo ? 'Halftone' : 'Photo'}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
