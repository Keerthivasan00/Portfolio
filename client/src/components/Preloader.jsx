import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ease } from './ui';

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const dur = 1900;
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 1, ease }}
    >
      <div className="preloader__top mono">
        <span>Portfolio / 2026</span>
        <span>Loading experience</span>
      </div>
      <div className="preloader__name">
        {'Keerthivasan'.split('').map((c, i) => (
          <motion.span
            key={i}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 + i * 0.05, duration: 0.8, ease }}
          >
            {c}
          </motion.span>
        ))}
      </div>
      <div className="preloader__bottom">
        <div className="preloader__bar"><motion.i style={{ scaleX: n / 100 }} /></div>
        <div className="preloader__count">{String(n).padStart(3, '0')}</div>
      </div>
    </motion.div>
  );
}
