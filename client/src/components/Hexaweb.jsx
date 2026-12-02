import React from 'react';
import { motion } from 'framer-motion';
import { Reveal, SplitHeading, SectionLabel, ease } from './ui';
import { services, profile } from '../data/content';

export default function Hexaweb() {
  return (
    <section className="section" id="hexaweb">
      <SectionLabel index="03">Hexaweb Technologies</SectionLabel>
      <div className="hexa__head">
        <SplitHeading className="h2" text="Idea → design → code → deploy." />
        <Reveal delay={0.2}>
          <p className="lead">My own small freelancing team, separate from my day job. We build products that ship.</p>
          <a className="btn btn--sm hexa__link" href={profile.hexaweb} target="_blank" rel="noopener noreferrer" data-cursor="Visit">hexawebtechnologies.in ↗</a>
          <div className="badges"><span className="badge badge--solid">Team Lead</span><span className="badge"><i className="dot" /> Taking projects</span></div>
        </Reveal>
      </div>

      <div className="services">
        {services.map((s, i) => (
          <motion.article key={s.title} className="service" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay: i * 0.1, ease }}>
            <span className="service__n mono">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <small className="mono">{s.tag}</small>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
