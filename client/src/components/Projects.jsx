import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal, SplitHeading, SectionLabel, ease } from './ui';
import { projects, profile } from '../data/content';

function Row({ p, i }) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  return (
    <motion.a
      className="proj"
      href={p.link}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="Open ↗"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: 0.05, ease }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
      style={{ '--mx': `${pos.x}%`, '--my': `${pos.y}%` }}
    >
      <span className="proj__n mono">{String(i + 1).padStart(2, '0')}</span>
      <div className="proj__main">
        <h3>{p.title}</h3>
        <p>{p.text}</p>
      </div>
      <div className="proj__stack">{p.stack.map((s) => <span key={s} className="mono">{s}</span>)}</div>
      <span className="proj__arrow">↗</span>
    </motion.a>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <SectionLabel index="04">Selected work</SectionLabel>
      <SplitHeading className="h2" text="Things I've built." />
      <div className="projlist">
        {projects.map((p, i) => <Row key={p.title} p={p} i={i} />)}
      </div>
      <Reveal className="more">
        <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noopener noreferrer">All repositories on GitHub ↗</a>
      </Reveal>
    </section>
  );
}
