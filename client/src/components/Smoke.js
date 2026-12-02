import React, { useEffect, useRef } from 'react';

/** Slow drifting smoke rendered on a tiny canvas, blurred up by CSS. */
export default function Smoke() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SCALE = 0.18;
    let w, h, raf;
    const mouse = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };

    const blobs = Array.from({ length: 9 }, (_, i) => ({
      x: Math.random(), y: Math.random(),
      r: 0.22 + Math.random() * 0.28,
      sx: (Math.random() - 0.5) * 0.00006 * (i % 2 ? 1 : -1),
      sy: (Math.random() - 0.5) * 0.00005,
      ph: Math.random() * 6.28,
      a: 0.03 + Math.random() * 0.05,
    }));

    const resize = () => {
      w = canvas.width = Math.ceil(window.innerWidth * SCALE);
      h = canvas.height = Math.ceil(window.innerHeight * SCALE);
    };
    const onMove = (e) => { mouse.tx = e.clientX / window.innerWidth; mouse.ty = e.clientY / window.innerHeight; };

    const draw = (t) => {
      mouse.x += (mouse.tx - mouse.x) * 0.02;
      mouse.y += (mouse.ty - mouse.y) * 0.02;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const b of blobs) {
        b.x += b.sx * 16; b.y += b.sy * 16;
        if (b.x < -0.2) b.x = 1.2; if (b.x > 1.2) b.x = -0.2;
        if (b.y < -0.2) b.y = 1.2; if (b.y > 1.2) b.y = -0.2;
        const px = b.x + (mouse.x - 0.5) * 0.08;
        const py = b.y + (mouse.y - 0.5) * 0.08;
        const r = (b.r + Math.sin(t * 0.0003 + b.ph) * 0.04) * Math.max(w, h);
        const g = ctx.createRadialGradient(px * w, py * h, 0, px * w, py * h, r);
        g.addColorStop(0, `rgba(236,234,228,${b.a})`);
        g.addColorStop(1, 'rgba(236,234,228,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    if (reduce) { draw(0); cancelAnimationFrame(raf); } else raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <>
      <canvas ref={ref} className="smoke" aria-hidden />
      <div className="grain" aria-hidden />
    </>
  );
}
