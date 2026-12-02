import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import photo from '../assets/photo.jpeg';
import { Reveal, SplitHeading, SectionLabel, Counter } from './ui';
import { stats, profile } from '../data/content';

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section className="section about" id="about" ref={ref}>
      <SectionLabel index="01">About</SectionLabel>
      <div className="about__grid">
        <Reveal className="about__photo" y={60}>
          <div className="frame">
            <motion.img src={photo} alt="Keerthivasan K" style={{ y: imgY, scale: 1.2 }} />
            <span className="frame__corner frame__corner--tl" /><span className="frame__corner frame__corner--br" />
          </div>
          <p className="mono frame__cap">Keerthivasan K — Junior Software Developer, Sparkout Tech Solutions</p>
        </Reveal>

        <div className="about__copy">
          <SplitHeading className="h2" text="Logic first. Pixels right after." />
          <Reveal delay={0.1}><p className="lead">I'm a full stack developer who loves the part of software people never see — clean APIs, solid data models and code that stays readable a year later.</p></Reveal>
          <Reveal delay={0.2}><p>I work across Java &amp; Spring Boot and the MERN / NestJS ecosystem, and I care just as much about the interface: tidy, responsive, and a little bit delightful. I work as a junior software developer at <b>Sparkout Tech Solutions</b>. I also lead <b><a className="ulink" href={profile.hexaweb} target="_blank" rel="noopener noreferrer">Hexaweb Technologies</a></b>, a small freelancing team that takes products from idea to design to code to deploy.</p></Reveal>
          <Reveal delay={0.3}><p>Right now I'm going deep on <b>DevOps</b> — Docker, Kubernetes, CI/CD and AWS — so the things I build also ship and scale reliably.</p></Reveal>
          <div className="stats">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i} className="stat">
                <strong><Counter to={s.value} suffix={s.suffix} /></strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
