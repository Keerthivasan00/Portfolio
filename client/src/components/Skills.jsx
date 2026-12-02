import React from 'react';
import { motion } from 'framer-motion';
import { Reveal, SplitHeading, SectionLabel, ease } from './ui';
import { skillGroups, levels, learning } from '../data/content';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <SectionLabel index="02">Skills</SectionLabel>
      <SplitHeading className="h2" text="The toolkit, and the quest log." />

      <div className="skills__grid">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 0.08} className="card skillcard">
            <h3 className="mono">{g.title}</h3>
            <div className="chips">
              {g.items.map((it, i) => (
                <motion.span key={it} className="chip" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease }} whileHover={{ y: -4 }}>
                  {it}
                </motion.span>
              ))}
            </div>
          </Reveal>
        ))}

        <Reveal delay={0.2} className="card levels">
          <h3 className="mono">Skill tree · level progress</h3>
          {levels.map((l, i) => (
            <div className="level" key={l.name}>
              <div className="level__top"><span>{l.name}</span><small className="mono">{l.status} · {l.value}%</small></div>
              <div className="level__bar">
                <motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: l.value / 100 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.2 + i * 0.12, ease }} />
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal className="learning">
        <p className="mono"><i className="dot" /> Currently learning — DevOps</p>
        <div className="learning__row">{learning.map((l) => <span key={l}>{l}</span>)}</div>
      </Reveal>
    </section>
  );
}
