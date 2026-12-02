import React from 'react';

const words = ['Java', 'Spring Boot', 'React', 'Node.js', 'NestJS', 'MongoDB', 'Docker', 'Kubernetes', 'AWS', 'TypeScript'];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {row.map((w, i) => <span key={i}>{w}<i /></span>)}
      </div>
          </div>
  );
}
