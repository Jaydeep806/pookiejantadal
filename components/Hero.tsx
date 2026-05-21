'use client';

import { useEffect, useState } from 'react';
import { TAGLINES } from '../data';
import styles from './Hero.module.css';

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  const [tlIdx, setTlIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTlIdx((prev) => (prev + 1) % TAGLINES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero} id="home">
      <svg className={styles.geoLines} viewBox="0 0 400 800" preserveAspectRatio="none">
        <line x1="0" y1="0" x2="400" y2="800" stroke="white" strokeWidth="1" />
        <line x1="80" y1="0" x2="400" y2="640" stroke="white" strokeWidth="0.5" />
        <line x1="160" y1="0" x2="400" y2="480" stroke="white" strokeWidth="0.5" />
        <line x1="0" y1="200" x2="400" y2="800" stroke="white" strokeWidth="0.5" />
        <line x1="0" y1="400" x2="400" y2="800" stroke="white" strokeWidth="0.5" />
        <circle cx="350" cy="150" r="120" fill="none" stroke="white" strokeWidth="0.5" />
        <circle cx="350" cy="150" r="80" fill="none" stroke="white" strokeWidth="0.3" />
        <circle cx="350" cy="150" r="40" fill="none" stroke="white" strokeWidth="0.5" />
      </svg>

      <div className={styles.inner}>
        <div className={styles.eyebrow}>
          Pookie Janta Dal · पूकी जनता दल · Est. 2026
        </div>

        <h1 className={styles.h1}>
          <em>Pookie</em>
          <br />
          Janta Dal
        </h1>

        <div className={styles.hindi}>पूकी जनता दल — Building a New India</div>

        <div className={styles.taglineWrap}>
          <div className={styles.tagline} key={tlIdx}>
            <strong>{TAGLINES[tlIdx].strong}</strong>
            {TAGLINES[tlIdx].text}
          </div>
        </div>

        <div className={styles.mainTag}>
          Rant Nahi. <span>Result Chahiye.</span>
        </div>

        <p className={styles.sub}>
          Pookie Janta Dal is not a protest. Not a meme. It is a structured political organisation
          built by India's frustrated, aspirational youth — to file RTIs, contest elections, and
          deliver measurable change.
        </p>

        <div className={styles.btns}>
          <button className="btn btn-red" onClick={() => (window.open('https://www.instagram.com/pookiejantadal?igsh=ZXE1Y3oxYnd5dG1h', '_blank'))}>
            Join the Movement
          </button>
          <button className="btn btn-outline" onClick={() => scrollTo('election')}>
            2029 Election Plan
          </button>
          <button className="btn btn-outline" onClick={() => scrollTo('issues')}>
            10 National Demands
          </button>
        </div>

        <div className={styles.stats}>
          {[
            { num: '10+', label: 'State Units' },
            { num: '6', label: 'Professional Wings' },
            { num: '30', label: 'RTI-Backed Issues' },
            { num: '₹0', label: 'Corporate Funding' },
          ].map((s) => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statNum}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
