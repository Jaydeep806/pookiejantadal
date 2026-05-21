'use client';

import { useState } from 'react';
import { ISSUES } from '../data';
import styles from './Issues.module.css';

export default function Issues() {
  const [votes, setVotes] = useState<number[]>(() => ISSUES.map((i) => i.votes ?? 0));
  const [votedUp, setVotedUp] = useState<Set<number>>(new Set());
  const [votedDown, setVotedDown] = useState<Set<number>>(new Set());

  const vote = (dir: 'up' | 'dn', idx: number) => {
    setVotes((prev) => {
      const next = [...prev];
      if (dir === 'up') {
        if (votedUp.has(idx)) {
          next[idx]--;
          setVotedUp((s) => { const n = new Set(s); n.delete(idx); return n; });
        } else {
          next[idx]++;
          setVotedUp((s) => new Set(s).add(idx));
          setVotedDown((s) => { const n = new Set(s); n.delete(idx); return n; });
        }
      } else {
        if (votedDown.has(idx)) {
          setVotedDown((s) => { const n = new Set(s); n.delete(idx); return n; });
        } else {
          if (!votedUp.has(idx) && next[idx] > 0) next[idx]--;
          setVotedDown((s) => new Set(s).add(idx));
          setVotedUp((s) => { const n = new Set(s); n.delete(idx); return n; });
        }
      }
      return next;
    });
  };

  return (
    <section className={styles.sec} id="issues">
      <div className={styles.inner}>
        <div className="sec-eyebrow" style={{ color: 'var(--red)' }}>National Manifesto</div>
        <h2 className="sec-h2 white">
          EIGHT DEMANDS.
          <br />
          <em>Non-Negotiable.</em>
        </h2>
        <p className="sec-sub white">
          Specific. Legally actionable. Electorally enforceable. We file RTIs on every one. We
          publish every result. We hold every candidate accountable.
        </p>
        <div className={styles.grid}>
          {ISSUES.map((issue, i) => (
            <div key={issue.n} className={styles.card}>
              <div className={styles.num}>{issue.n}</div>
              <span className={styles.tag}>{issue.tag}</span>
              <div className={styles.title}>{issue.t}</div>
              <div className={styles.desc}>{issue.d}</div>
              <div className={styles.voteRow}>
                <button
                  className={`${styles.voteBtn} ${votedUp.has(i) ? styles.votedUp : ''}`}
                  onClick={() => vote('up', i)}
                >
                  ▲ {votes[i].toLocaleString()}
                </button>
                <button
                  className={`${styles.voteBtn} ${votedDown.has(i) ? styles.votedDown : ''}`}
                  onClick={() => vote('dn', i)}
                >
                  ▼
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
