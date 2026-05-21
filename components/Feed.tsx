'use client';

import { useState } from 'react';
import { FEED_ITEMS } from '../data';
import styles from './Feed.module.css';

type FilterType = 'all' | 'state' | 'profession' | 'college';

export default function Feed() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [votes, setVotes] = useState(() => FEED_ITEMS.map((f) => f.votes));

  const feedVote = (idx: number, dir: 'up' | 'dn') => {
    setVotes((prev) => {
      const next = [...prev];
      if (dir === 'up') next[idx]++;
      else if (next[idx] > 0) next[idx]--;
      return next;
    });
  };

  const visible = FEED_ITEMS.filter((f) => filter === 'all' || f.type === filter);

  return (
    <section className={styles.sec} id="feed">
      <div className={styles.inner}>
        <div className="sec-eyebrow">Community Feed</div>
        <h2 className="sec-h2">
          ISSUES RAISED
          <br />
          <em>By the Youth</em>
        </h2>
        <p className="sec-sub">
          Real issues raised by PJD members — categorised by state, profession, and college. Every
          issue is reviewed and tracked. Top issues become RTI filings.
        </p>

        <div className={styles.filters}>
          {(['all', 'state', 'profession', 'college'] as FilterType[]).map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All Issues' : f === 'state' ? 'By State' : f === 'profession' ? 'By Profession' : 'By College'}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visible.map((f, rawIdx) => {
            const idx = FEED_ITEMS.indexOf(f);
            return (
              <div key={idx} className={styles.card}>
                <div className={styles.cat}>{f.cat}</div>
                <div className={styles.title}>{f.t}</div>
                <div className={styles.desc}>{f.d}</div>
                <div className={styles.meta}>
                  <span className={styles.state}>{f.state}</span>
                  <div className={styles.voteRow}>
                    <span className={styles.voteBtn} onClick={() => feedVote(idx, 'up')}>
                      ▲ {votes[idx]}
                    </span>
                    <span className={styles.voteBtn} onClick={() => feedVote(idx, 'dn')}>▼</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
