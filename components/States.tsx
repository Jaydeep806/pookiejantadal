'use client';

import { useState } from 'react';
import { STATES } from '../data';
import styles from './States.module.css';

type State = typeof STATES[0];

export default function States() {
  const [modalState, setModalState] = useState<State | null>(null);
  const [issueTitle, setIssueTitle] = useState('');
  const [issueDesc, setIssueDesc] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const openState = (s: State) => {
    setSubmitted(false);
    setIssueTitle('');
    setIssueDesc('');
    setModalState(s);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalState(null);
    document.body.style.overflow = '';
  };

  const submitIssue = () => {
    if (!issueTitle.trim()) { alert('Please enter an issue title.'); return; }
    setSubmitted(true);
  };

  return (
    <>
      <section className={styles.sec} id="states">
        <div className={styles.inner}>
          <div className="sec-eyebrow">State Units</div>
          <h2 className="sec-h2">
            JOIN YOUR
            <br />
            <em>State Chapter</em>
          </h2>
          <p className="sec-sub">
            Each state unit is autonomous within the national constitution. Minimum 50 active
            members for recognition. Click any state to raise an issue or join your chapter.
          </p>
          <div className={styles.grid}>
            {STATES.map((s) => (
              <div
                key={s.n}
                className={`${styles.card} ${s.priority ? styles.priority : ''}`}
              >
                <div className={styles.cardHdr}>
                  <div className={styles.name}>{s.n}</div>
                  <div className={`${styles.badge} ${s.priority ? '' : styles.badgeNormal}`}>
                    {s.seats}
                  </div>
                </div>
                <div className={styles.cardBody}>
                  {s.issues.slice(0, 2).map((iss, i) => (
                    <div key={i} className={styles.issue}>{iss}</div>
                  ))}
                  <button className={styles.openBtn} onClick={() => openState(s)}>
                    Open Chapter →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {modalState && (
        <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className={styles.modal}>
            <div className={styles.modalHdr}>
              <div className={styles.modalTitle}>{modalState.n}</div>
              <button className={styles.modalClose} onClick={closeModal}>✕</button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.modalSection}>
                <div className={styles.secTitle}>State Overview</div>
                <div className={styles.stateInfo}>
                  <strong>Assembly seats:</strong> {modalState.seats}
                  <br /><br />
                  <strong>Key issues:</strong>
                  <ul className={styles.keyIssues}>
                    {modalState.issues.map((iss, i) => <li key={i}>{iss}</li>)}
                  </ul>
                </div>
              </div>

              <div className={styles.modalSection}>
                <div className={styles.secTitle}>Raise Your Issue</div>
                <div className={styles.issueSubmit}>
                  {!submitted ? (
                    <>
                      <div className="form-field">
                        <label>Issue Title</label>
                        <input
                          type="text"
                          placeholder="Brief title of the issue"
                          value={issueTitle}
                          onChange={(e) => setIssueTitle(e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label>Describe the Issue</label>
                        <textarea
                          placeholder="What is the problem? Who is affected? What evidence do you have?"
                          value={issueDesc}
                          onChange={(e) => setIssueDesc(e.target.value)}
                        />
                      </div>
                      <button className="btn btn-red" style={{ width: '100%', justifyContent: 'center' }} onClick={submitIssue}>
                        Submit Issue for RTI Review
                      </button>
                    </>
                  ) : (
                    <div className={styles.successMsg}>
                      <div className={styles.successIco}>✅</div>
                      <div className={styles.successTitle}>Issue Submitted!</div>
                      <p className={styles.successText}>
                        Your issue has been received. If it gets 50+ upvotes from PJD members, it
                        becomes an RTI filing.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className={styles.modalSection}>
                <div className={styles.secTitle}>Top Issues in This State</div>
                {[
                  { title: `Paper leak in ${modalState.n} state exam — 2025`, desc: 'Question paper circulated 24 hours before examination. 45,000 aspirants affected. RTI filed.', votes: 247 },
                  { title: 'Government vacancy unfilled for 3+ years', desc: '2,400 sanctioned posts in state PWD remain vacant since 2022 notification.', votes: 191 },
                ].map((item, i) => (
                  <div key={i} className={styles.issueItem}>
                    <div className={styles.iiTitle}>{item.title}</div>
                    <div className={styles.iiDesc}>{item.desc}</div>
                    <div className={styles.iiVote}>
                      <button className={styles.iiBtn}>▲ {item.votes}</button>
                      <button className={styles.iiBtn}>▼</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.modalSection}>
                <div className={styles.secTitle}>State Executive Council</div>
                <div className={styles.comingSoon}>
                  STATE EXECUTIVE COUNCIL — COMING SOON · Applications open after 50 active members registered
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
