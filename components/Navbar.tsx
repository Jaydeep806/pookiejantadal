'use client';

import { useState } from 'react';
import styles from './Navbar.module.css';

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav} id="topnav">
      <div className={styles.inner}>
        <div className={styles.brand} onClick={() => window.scrollTo(0, 0)}>
          <span>Pookie Janta</span> Dal
        </div>

        {/* Desktop Links */}
        <div className={styles.links}>
          <a onClick={() => scrollTo('election')}>2029</a>
          <a onClick={() => scrollTo('identity')}>Identity</a>
          <a onClick={() => scrollTo('philosophy')}>Vision</a>
          <a onClick={() => scrollTo('issues')}>Demands</a>
          <a onClick={() => scrollTo('eligibility')}>Eligibility</a>
          <a onClick={() => scrollTo('wings')}>Wings</a>
          <a className={styles.cta} onClick={() => scrollTo('membership')}>Join Now</a>
        </div>

        {/* Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? styles.open : ''}></span>
          <span className={menuOpen ? styles.open : ''}></span>
          <span className={menuOpen ? styles.open : ''}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {[
            ['2029 Election', 'election'],
            ['Identity', 'identity'],
            ['Vision', 'philosophy'],
            ['Demands', 'issues'],
            ['Eligibility', 'eligibility'],
            ['Wings', 'wings'],
            ['Join Now', 'membership']
          ].map(([label, id]) => (
            <a
              key={id}
              onClick={() => { scrollTo(id); setMenuOpen(false); }}
            >
              {label}
            </a>
          ))}
          <a
            className={styles.mobileCta}
            onClick={() => { scrollTo('membership'); setMenuOpen(false); }}
          >
            Join Now
          </a>
        </div>
      )}
    </nav>
  );
}
