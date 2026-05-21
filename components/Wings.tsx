'use client';

import { WINGS } from '../data';
import styles from './Wings.module.css';

export default function Wings() {
  const joinWing = (name: string) => {
    alert(
      `Thank you for interest in ${name}!\n\nYou will be redirected to the wing application form. A coordinator will reach out within 3-5 working days.`
    );
  };

  const openWingIssue = (name: string) => {
    alert(
      `Issue submission for ${name} is now open.\n\nIn the full platform, this opens an issue submission form specific to ${name}.`
    );
  };

  return (
    <section className={styles.sec} id="wings">
      <div className={styles.inner}>
        <div className="sec-eyebrow" style={{ color: 'var(--red)' }}>Professional Wings</div>
        <h2 className="sec-h2 white">
          YOUR PROFESSION.
          <br />
          <em>Your Wing. Your Fight.</em>
        </h2>
        <p className="sec-sub white">
          Six semi-autonomous wings. Each has its own national president, state chapters, issue
          mandate, and annual flagship report. Wings feed issues to the National Executive Council.
        </p>
        <div className={styles.grid}>
          {WINGS.map((w) => (
            <div key={w.n} className={styles.card}>
              <div className={styles.cardHdr}>
                <div className={styles.tag}>{w.tag}</div>
                <div className={styles.name}>{w.n}</div>
                <div className={styles.sub}>{w.s}</div>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.forLabel}>For: {w.w}</div>
                <div className={styles.issues}>
                  {w.is.map((issue, i) => (
                    <div key={i} className={styles.issue}>{issue}</div>
                  ))}
                </div>
                <div className={styles.action}>
                  <strong>Flagship:</strong> {w.a}
                </div>
                <div className={styles.btns}>
                  <button className={styles.joinBtn} onClick={() => joinWing(w.n)}>
                    {w.btn} →
                  </button>
                  <button className={styles.issueBtn} onClick={() => openWingIssue(w.n)}>
                    Raise Issue
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
