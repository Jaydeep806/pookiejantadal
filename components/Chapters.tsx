'use client';

import { useState } from 'react';
import { CHAPTERS } from '../data';
import styles from './Chapters.module.css';

export default function Chapters() {
  const [formData, setFormData] = useState({
    name: '', city: '', state: '', pres: '', email: '', count: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [joinedChapters, setJoinedChapters] = useState<Set<number>>(new Set());

  const update = (k: string, v: string) => setFormData((prev) => ({ ...prev, [k]: v }));

  const registerChapter = () => {
    if (!formData.name || !formData.pres) { alert('Please fill college name and president name.'); return; }
    if (formData.count && parseInt(formData.count) < 25) { alert('Minimum 25 founding members required.'); return; }
    setSubmitted(true);
  };

  const joinChapter = (i: number) => {
    setJoinedChapters((prev) => new Set(prev).add(i));
  };

  const STATE_OPTIONS = ['Uttar Pradesh','Bihar','Delhi','Maharashtra','Karnataka','West Bengal','Rajasthan','Jharkhand','Punjab','Telangana','Other'];

  return (
    <section className={styles.sec} id="chapters">
      <div className={styles.inner}>
        <div className="sec-eyebrow">College Chapters</div>
        <h2 className="sec-h2">
          PJD COLLEGE
          <br />
          <em>Chapters</em>
        </h2>
        <p className="sec-sub">
          The youth nursery of the movement. Every recognised chapter feeds future leaders into
          district and state structure. Minimum 25 members to register.
        </p>

        <div className={styles.layout}>
          {/* Left column */}
          <div>
            <div className={styles.box}>
              <div className={styles.boxTitle}>6 Office Bearers Per Chapter</div>
              {[
                { role: 'Chapter President', fn: 'Leads chapter, interfaces with district' },
                { role: 'Academic Secretary', fn: 'Placements, fees, hostel issues' },
                { role: 'RTI Secretary', fn: 'Files RTIs on college administration' },
                { role: 'Media Secretary', fn: 'Campus social media, notice boards' },
                { role: 'Cultural Secretary', fn: 'Debates, Jan Sunwais, events' },
                { role: "Women's Representative", fn: 'Campus safety, gender equity' },
              ].map((r) => (
                <div key={r.role} className={styles.roleRow}>
                  <span className={styles.roleName}>{r.role}</span>
                  <span className={styles.roleFn}>{r.fn}</span>
                </div>
              ))}
            </div>

            <div className={styles.box} style={{ marginTop: '16px' }}>
              <div className={styles.boxTitle}>Monthly Calendar</div>
              {[
                { wk: 'Week 1', act: 'Issue of the month — campus debate or panel' },
                { wk: 'Week 2', act: 'RTI or petition drive on campus/district issue' },
                { wk: 'Week 3', act: 'Jan Sunwai or community outreach event' },
                { wk: 'Week 4', act: 'Report to district committee — results, attendance' },
              ].map((c) => (
                <div key={c.wk} className={styles.calRow}>
                  <span className={styles.calWk}>{c.wk}</span>
                  <span className={styles.calAct}>{c.act}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div>
            <div className={styles.box}>
              <div className={styles.boxTitle}>Register Your Chapter</div>
              {!submitted ? (
                <>
                  <div className="form-field">
                    <label>College Name</label>
                    <input type="text" placeholder="e.g. IIT Delhi, Patna University…" value={formData.name} onChange={(e) => update('name', e.target.value)} />
                  </div>
                  <div className={styles.twoCol}>
                    <div className="form-field">
                      <label>City</label>
                      <input type="text" placeholder="City" value={formData.city} onChange={(e) => update('city', e.target.value)} />
                    </div>
                    <div className="form-field">
                      <label>State</label>
                      <select value={formData.state} onChange={(e) => update('state', e.target.value)}>
                        <option value="">State</option>
                        {STATE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-field">
                    <label>Chapter President Name</label>
                    <input type="text" placeholder="Full name" value={formData.pres} onChange={(e) => update('pres', e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>Contact Email</label>
                    <input type="email" placeholder="president@college.ac.in" value={formData.email} onChange={(e) => update('email', e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>Founding Members (min 25)</label>
                    <input type="number" min="25" placeholder="Number of founding members" value={formData.count} onChange={(e) => update('count', e.target.value)} />
                  </div>
                  <button className="btn btn-red" style={{ width: '100%', justifyContent: 'center' }} onClick={registerChapter}>
                    Submit Chapter Application
                  </button>
                </>
              ) : (
                <div className={styles.successMsg}>
                  <div className={styles.successIco}>🎓</div>
                  <div className={styles.successTitle}>Chapter Application Received!</div>
                  <p className={styles.successText}>
                    Your chapter application has been submitted. A district coordinator will reach
                    out within 5 working days.
                  </p>
                </div>
              )}
            </div>

            <div className={styles.box} style={{ marginTop: '16px' }}>
              <div className={styles.boxTitle}>Active Chapters</div>
              <div className={styles.chapterList}>
                {CHAPTERS.map((c, i) => (
                  <div key={i} className={styles.chapterItem}>
                    <div>
                      <div className={styles.chName}>{c.n}</div>
                      <div className={styles.chMeta}>{c.c} · {c.m}</div>
                    </div>
                    <button
                      className={`${styles.joinBtn} ${joinedChapters.has(i) ? styles.joined : ''}`}
                      onClick={() => joinChapter(i)}
                    >
                      {joinedChapters.has(i) ? 'Joined ✓' : 'Join'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
