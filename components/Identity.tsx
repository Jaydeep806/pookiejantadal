'use client';

import styles from './Identity.module.css';

export default function Identity() {
  return (
    <section className={styles.sec} id="identity">
      <div className={styles.bg} />
      <div className={styles.inner}>
        <div className="sec-eyebrow" style={{ color: 'var(--red)', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '1rem' }}>
          Identity
        </div>
        <h2 className={styles.title}>
          What Is Pookie Janta Dal?
        </h2>

        <div className={styles.manifesto}>
          <p className={styles.lead}>
            Pookie Janta Dal is not a protest group. It is not a pressure collective. It is not another youth wing attached to an existing party.
          </p>
          <p className={styles.highlight}>
            It is an <strong>alternate political establishment</strong> — built from scratch, by the people the system forgot to care about.
          </p>

          <div className={styles.weAreBlock}>
            <p>We are the NEET/JEE aspirant who gave three years and watched the paper leak on the morning of the exam.</p>
            <p>We are the graduate with a degree and no offer letter.</p>
            <p>We are the farmer's child who studied under a streetlight to escape the field—and found the same broken system waiting at the other end.</p>
            <p>We are the woman who calculates her route home before she leaves.</p>
            <p>We are the first-time voter who was told their vote matters, and then watched it matter to everyone except them.</p>
          </div>

          <p className={styles.conclusion}>
            We came from <em>chai-ki-tapri</em> politics—loud, passionate, unheard. We are building something different. Something that doesn't just speak outside the gates. <strong>Something that walks in.</strong>
          </p>
        </div>

        <div className={styles.verdict}>
          <p className={styles.verdictText}>
            “For Those Who Care - Gen Z.”
            <br />
            <span className={styles.verdictSub}>No More Rants. Only Results.</span>
          </p>
        </div>
      </div>
    </section>
  );
}