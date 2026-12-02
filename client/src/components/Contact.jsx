import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import { Reveal, SplitHeading, SectionLabel, Magnetic } from './ui';
import { profile } from '../data/content';

export default function Contact() {
  const [form, setForm] = useState({ to_name: '', from_name: '', message: '' });
  const [status, setStatus] = useState('idle');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setStatus('sending');
    emailjs
      .send('service_uws9br8', 'template_ardpawd', form, 'lw6hH4v4WLmoPH4Xh')
      .then(() => { setStatus('sent'); setForm({ to_name: '', from_name: '', message: '' }); })
      .catch(() => setStatus('error'));
  };

  return (
    <section className="section contact" id="contact">
      <SectionLabel index="05">Contact</SectionLabel>
      <SplitHeading className="h1" text="Let's make something great together." />

      <div className="contact__grid">
        <Reveal className="contact__info">
          <p className="lead">Have a product in mind, or a team that needs a backend lead? Drop a message — I read everything.</p>
          <a className="contact__mail" href={`mailto:${profile.email}`} data-cursor="Write">{profile.email}</a>
          <div className="socials">
            <Magnetic><a className="btn btn--ghost btn--sm" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></Magnetic>
            <Magnetic><a className="btn btn--ghost btn--sm" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></Magnetic>
            <Magnetic><a className="btn btn--ghost btn--sm" href={profile.hexaweb} target="_blank" rel="noopener noreferrer">Hexaweb ↗</a></Magnetic>
            <Magnetic><a className="btn btn--ghost btn--sm" href={profile.cv} download="Keerthivasan_CV.pdf">Résumé ↓</a></Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form className="form" onSubmit={submit}>
            <label><span className="mono">Name</span><input name="to_name" value={form.to_name} onChange={change} required placeholder="Your name" /></label>
            <label><span className="mono">Email</span><input type="email" name="from_name" value={form.from_name} onChange={change} required placeholder="you@email.com" /></label>
            <label><span className="mono">Message</span><textarea name="message" rows="5" value={form.message} onChange={change} required placeholder="Tell me about your project…" /></label>
            <button className="btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent — thank you ✓' : 'Send message →'}
            </button>
            {status === 'error' && <p className="form__err mono">Something went wrong. Please email me directly.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
