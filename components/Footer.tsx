'use client';

import styles from './Footer.module.css';

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* COLUMN 1: Brand & Socials */}
          <div>
            <div className={styles.brand}><span>Pookie Janta</span> Dal</div>
            <p className={styles.desc}>
              पूकी जनता दल — Building a New India. A political organisation for India's
              aspirational youth. Est. 2026. All accounts audited and public.
            </p>
            
            {/* SOCIAL ICONS (Left-Aligned by default in this column) */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              {/* INSTAGRAM */}
              <a 
                href="https://www.instagram.com/pookiejantadal?igsh=ZXE1Y3oxYnd5dG1h" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ color: '#ffffff', transition: 'opacity 0.2s' }} 
                onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'} 
                onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
              >
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* X (TWITTER) */}
              <a 
                href="https://x.com/Pookiejantadal" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ color: '#ffffff', transition: 'opacity 0.2s' }} 
                onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'} 
                onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
              >
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 4.09H5.078z" />
                </svg>
              </a>
            </div>
          </div>
          
          {/* COLUMN 2 */}
          <div>
            <div className={styles.colTitle}>Join</div>
            <a className={styles.link} onClick={() => scrollTo('membership')}>National Membership</a>
            <a className={styles.link} onClick={() => scrollTo('states')}>State Units</a>
            <a className={styles.link} onClick={() => scrollTo('wings')}>Professional Wings</a>
            <a className={styles.link} onClick={() => scrollTo('chapters')}>College Chapters</a>
          </div>
          
          {/* COLUMN 3 */}
          <div>
            <div className={styles.colTitle}>Issues</div>
            <span className={styles.link}>Paper Leaks</span>
            <span className={styles.link}>Unemployment</span>
            <span className={styles.link}>Gig Worker Rights</span>
            <span className={styles.link}>Corruption</span>
            <span className={styles.link}>Agnipath Reform</span>
          </div>
          
          {/* COLUMN 4 */}
          <div>
            <div className={styles.colTitle}>Organisation</div>
            <span className={styles.link}>Manifesto</span>
            <span className={styles.link}>Constitution</span>
            <span className={styles.link}>RTI Tracker</span>
            <span className={styles.link}>Results Report</span>
            <span className={styles.link}>2029 Strategy</span>
          </div>
        </div>
        
        {/* BOTTOM ROW */}
        <div className={styles.bottom}>
          <div className={styles.copy}>© 2026 POOKIE JANTA DAL · pjdindia.in · Est. 2026</div>
          <div className={styles.slogan}>Rant nahi. Result chahiye.</div>
        </div>
      </div>
    </footer>
  );
}