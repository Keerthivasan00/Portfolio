import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, AnimatePresence } from 'framer-motion';
import { Magnetic, ease } from './ui';
import { profile, roles, terminal } from '../data/content';

function RoleSwap() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600); return () => clearInterval(t); }, []);
  return (
    <span className="roleswap">
      <AnimatePresence mode="wait">
        <motion.em key={i} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.6, ease }}>
          {roles[i]}
        </motion.em>
      </AnimatePresence>
    </span>
  );
}

function Terminal({ start }) {
  const [lines, setLines] = useState([]);
  const [typing, setTyping] = useState('');

  useEffect(() => {
    if (!start) return;
    let cancelled = false;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await sleep(1200);
      for (const step of terminal) {
        for (let c = 1; c <= step.cmd.length; c++) {
          if (cancelled) return;
          setTyping(step.cmd.slice(0, c));
          await sleep(45 + Math.random() * 40);
        }
        await sleep(300);
        if (cancelled) return;
        setLines((l) => [...l, step]);
        setTyping('');
        await sleep(550);
      }
    })();
    return () => { cancelled = true; };
  }, [start]);

  return (
    <motion.div className="term" initial={{ opacity: 0, y: 40 }} animate={start ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9, duration: 1, ease }}>
      <div className="term__bar"><i /><i /><i /><span className="mono">~/keerthivasan</span></div>
      <div className="term__body mono">
        {lines.map((l, i) => (
          <div key={i}><p><b>$</b> {l.cmd}</p><p className="term__out">→ {l.out}</p></div>
        ))}
        <p><b>$</b> {typing}<span className="caret" /></p>
      </div>
    </motion.div>
  );
}

export default function Hero({ ready }) {
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 700], [0, -120]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const m = (e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
    window.addEventListener('mousemove', m);
    return () => window.removeEventListener('mousemove', m);
  }, [mx, my]);
  const x1 = useTransform(mx, [-0.5, 0.5], [18, -18]);
  const x2 = useTransform(mx, [-0.5, 0.5], [-26, 26]);
  const y1 = useTransform(my, [-0.5, 0.5], [10, -10]);

  const line = (txt, d, style) => (
    <span className="hero__mask">
      <motion.span style={style} initial={{ y: '115%' }} animate={ready ? { y: 0 } : {}} transition={{ duration: 1.1, delay: d, ease }}>{txt}</motion.span>
    </span>
  );

  return (
    <section className="hero" id="top">
      <motion.div className="hero__inner" style={{ y: lift, opacity: fade }}>
        <motion.p className="hero__eyebrow mono" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
          <i className="dot" /> Available for freelance
        </motion.p>

        <h1 className="hero__title" aria-label={profile.name}>
          {line('Keerthivasan', 0.1, { x: x1, y: y1, display: 'inline-block' })}
          {line('K. developer', 0.25, { x: x2, display: 'inline-block' })}
        </h1>

        <div className="hero__row">
          <div className="hero__left">
          <motion.p className="hero__lead" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.8, duration: 1, ease }}>
            <RoleSwap />
            {profile.tagline}
          </motion.p>
          <motion.div className="hero__cta" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1, duration: 1, ease }}>
            <Magnetic><a className="btn" href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); }}>View work</a></Magnetic>
            <Magnetic><a className="btn btn--ghost" href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>Let's talk</a></Magnetic>
          </motion.div>
          </div>
          <Terminal start={ready} />
        </div>
      </motion.div>

      <motion.div className="hero__scroll mono" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.6 }}>
        <span>Scroll</span><i />
      </motion.div>
    </section>
  );
}
