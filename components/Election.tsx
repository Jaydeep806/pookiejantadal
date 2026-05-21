'use client';

import { useState } from 'react';
import styles from './Election.module.css';

export default function Election() {
  const [voted, setVoted] = useState(false);
  const [counts, setCounts] = useState({ yes: 0, no: 0 });

  const vote = (dir: 'yes' | 'no') => {
    if (voted) return;
    setVoted(true);
    setCounts((prev) => ({ ...prev, [dir]: prev[dir] + 1 }));
  };

  const total = counts.yes + counts.no;
  const yPct = total > 0 ? Math.round((counts.yes / total) * 100) : 0;

  return (
    <section className={styles.sec} id="election">
      <div className={styles.bg} />
      <div className={styles.inner}>
        <div className="sec-eyebrow" style={{ color: 'var(--red)' }}>
          Strategic Decision · The Question India's Youth Must Answer
        </div>
        <h2 className={styles.q}>
          SHOULD POOKIE JANTA DAL
          <br />
          <em>Contest Elections in 2029?</em>
        </h2>
        <p className={styles.context}>
          This is not a rhetorical question. It is the most consequential decision this movement
          will make. We are putting it to every member — your vote shapes the strategy. Below are
          the honest arguments on both sides.
        </p>

        <div className={styles.grid}>
          <div className={`${styles.card} ${styles.forCard}`}>
            <div className={styles.cardTitle}>✓ &nbsp;Arguments FOR contesting in 2029</div>
            <ul className={styles.list}>
              {[
                'Movements without electoral participation eventually fade — Anna Hazare, India Against Corruption, all faded without seats',
                '2029 gives 3 years to build booth-level presence — enough for 25-30% seat contesting',
                'Even losing deposits sends a signal — crores of votes for PJD changes the political conversation permanently',
                'By-elections from 2027 can be the training ground — contest every one, win some, build experience',
                'Youth issues will peak before 2029 — paper leaks, unemployment, gig rights are the defining issues of this cycle',
                'Independent MPs in Parliament can table questions, demand answers — even 5 seats changes the game',
              ].map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div className={`${styles.card} ${styles.againstCard}`}>
            <div className={`${styles.cardTitle} ${styles.againstTitle}`}>
              ✗ &nbsp;Arguments AGAINST contesting in 2029
            </div>
            <ul className={`${styles.list} ${styles.againstList}`}>
              {[
                '2,800+ registered parties in India — most contest once and disappear after losing deposits',
                'No caste coalition strategy = no seat wins in UP, Bihar, Maharashtra without 10+ years of ground work',
                'Election deposits alone for 163 seats = ₹3-5 crore minimum — no funding model ready',
                'Premature elections destroy credibility — better to build 10 years and win decisively than contest and lose badly',
                'Co-option risk peaks at election time — parties will offer your candidates tickets, splitting the movement',
                '2034 with a full decade of RTIs, Jan Sunwais, and visible results is a stronger foundation',
              ].map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        </div>

        <div className={styles.voteRow}>
          <button
            className={`${styles.voteBtn} ${styles.voteYes}`}
            onClick={() => vote('yes')}
            disabled={voted}
          >
            Yes — Contest in 2029
          </button>
          <button
            className={`${styles.voteBtn} ${styles.voteNo}`}
            onClick={() => vote('no')}
            disabled={voted}
          >
            No — Build till 2034
          </button>
          <span className={styles.voteCount}>
            {voted
              ? `${yPct}% say Contest in 2029 · ${100 - yPct}% say Wait till 2034 (${total} vote${total > 1 ? 's' : ''} cast)`
              : 'Cast your vote above'}
          </span>
        </div>

        <div className={styles.verdict}>
          <div className={styles.verdictLabel}>Strategic Analysis — Pookie Janta Dal Core Team</div>
          <p className={styles.verdictText}>
            The recommendation is a{' '}
            <strong style={{ color: '#fff' }}>phased approach</strong>: Contest{' '}
            <em>all state by-elections from 2027</em> as a training ground. Contest a{' '}
            <em>targeted 25% of assembly seats</em> in the 4 states where we have strongest ground
            presence by 2028. Then take the 2029 Lok Sabha decision based on actual vote share
            achieved. A movement that wins 3% of votes in 2 states and 0 seats is not a failure —
            it is a launch pad. But a movement that contests 200 seats, loses all deposits, and has
            no money left is finished.{' '}
            <strong style={{ color: '#fff' }}>Discipline over ambition. Ground presence over optics.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
