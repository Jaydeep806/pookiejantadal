import styles from './Philosophy.module.css';

const PILLARS = [
  {
    num: '01',
    title: 'Unite the Exhausted',
    desc: 'Bringing every ignored, angry young Indian under one roof—students, unemployed graduates, JEE/NEET/Civil aspirants, farmers, and women.',
    icon: (
      // Icon: A shield/check or a gathering point (using a unified circle/path concept)
      <svg viewBox="0 0 24 24" fill="none" stroke="#C0182A" strokeWidth="2" width="22" height="22">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Street to Assembly',
    desc: 'We refuse to be sidelined. We carry our voices and struggles directly from the streets into the assembly, and from the assembly into the law.',
    icon: (
      // Icon: Upward trending arrow or megaphone (using a path for movement)
      <svg viewBox="0 0 24 24" fill="none" stroke="#C0182A" strokeWidth="2" width="22" height="22">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Permanent Accountability',
    desc: 'Raising our demands on the floor of Parliament. We keep our voices permanently on record and hold every elected representative accountable.',
    icon: (
      // Icon: A strict record/document or gavel
      <svg viewBox="0 0 24 24" fill="none" stroke="#C0182A" strokeWidth="2" width="22" height="22">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'We Are A Constituency',
    desc: 'Gen Z is not just a demographic for politicians to talk down to. We are a unified voting constituency with real power. And we vote.',
    icon: (
      // Icon: A ballot box or checkmark
      <svg viewBox="0 0 24 24" fill="none" stroke="#C0182A" strokeWidth="2" width="22" height="22">
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
];

export default function Philosophy() {
  return (
    <section className={styles.sec} id="philosophy">
      <div className={styles.inner}>
        <div className="sec-eyebrow">Our Vision for a New India</div>
        <h2 className="sec-h2">
          Our Vision
          <br />
          <em>An Alternate Establishment.</em>
        </h2>
        <p className="sec-sub">
          We don't just want a seat at the table; we want to build the table. 
          This is an alternate political establishment for every ignored, exhausted, and angry 
          young Indian—driven by four core commitments.
        </p>
        <div className={styles.grid}>
          {PILLARS.map((p) => (
            <div key={p.num} className={styles.card}>
              <div className={styles.iconWrap}>{p.icon}</div>
              <div className={styles.title}>{p.title}</div>
              <div className={styles.desc}>{p.desc}</div>
              <div className={styles.num}>{p.num}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}