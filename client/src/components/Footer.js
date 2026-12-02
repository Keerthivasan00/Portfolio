import React from 'react';
import { profile } from '../data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__big" aria-hidden>Code. Design. Create. Deploy.</div>
      <div className="footer__row mono">
        <span>© {new Date().getFullYear()} {profile.name} · <a href={profile.hexaweb} target="_blank" rel="noopener noreferrer">hexawebtechnologies.in</a></span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
      </div>
    </footer>
  );
}
