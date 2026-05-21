'use client';

import { useState, useRef } from 'react';
import styles from './Membership.module.css';
import { registerMember } from '../app/actions/membership'; 

const STATES = ['Uttar Pradesh','Bihar','West Bengal','Delhi','Maharashtra','Karnataka','Rajasthan','Jharkhand','Punjab','Telangana','Other'];
const PROFESSIONS = ['Student (School)','Student (College/University)','UPSC/PSC Aspirant','Engineer','Doctor / Medical Student','Lawyer / Law Student','Farmer / Agri Student','Gig Worker','Entrepreneur / Startup','Freelancer','Content Creator','Teacher / Educator','Employed (Private Sector)','Employed (Government)','Unemployed','Other'];
const ISSUES_LIST = ['Paper leaks and exam fraud','Youth unemployment','Corruption in govt contracts','Gig worker rights','Agnipath scheme reform','Mental health of students','Rural labour rights','Digital divide','Police reform','Education mafia'];

export default function Membership() {
  const [form, setForm] = useState({ fn: '', ln: '', email: '', state: '', prof: '', issue: '' });
  const [certVisible, setCertVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [popup, setPopup] = useState({ visible: false, title: '', message: '', type: 'error' });
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));
  const showPopupMsg = (title: string, message: string, type: 'error' | 'success' = 'error') => {
    setPopup({ visible: true, title, message, type });
  };

  const makeCert = async () => {
    if (!form.fn || !form.ln) { 
      showPopupMsg('Incomplete Details', 'Please enter your first and last name.'); 
      return; 
    }
    if (!form.email) { 
      showPopupMsg('Missing Email', 'Please enter a valid email address.'); 
      return; 
    }
    if (!form.state || !form.prof) { 
      showPopupMsg('Incomplete Details', 'Please select your state and profession.'); 
      return; 
    }

    setIsLoading(true);

    const mid = 'PJD-' + Math.random().toString(36).substring(2, 7).toUpperCase() + '-2026';
    const res = await registerMember({ ...form, memberId: mid });

    if (!res.success) {
      setIsLoading(false);
      const errorMessage = res.error || 'An unknown error occurred.';

      const isAlreadyRegistered = errorMessage.toLowerCase().includes('already');
      showPopupMsg(
        isAlreadyRegistered ? 'Already Registered' : 'Registration Failed', 
        errorMessage
      );
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) { setIsLoading(false); return; }
    
    const ctx = canvas.getContext('2d');
    if (!ctx) { setIsLoading(false); return; }

    const W = 900, H = 620;
    ctx.clearRect(0, 0, W, H);

    const full = form.fn + ' ' + form.ln;
    const dt = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

    // --- Drawing logic ---
    ctx.fillStyle = '#F5F0E8';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0D0D0D';
    ctx.fillRect(0, 0, W, 180);
    ctx.fillStyle = '#C0182A';
    ctx.fillRect(0, 0, 6, H);
    ctx.fillRect(W - 6, 0, 6, H);
    ctx.fillRect(0, 0, W, 4);
    ctx.fillRect(0, H - 4, W, 4);
    ctx.fillStyle = '#F5F0E8';
    ctx.fillRect(6, 4, W - 12, 3);

    const cm = (x: number, y: number, w: number, h: number) => {
      ctx.fillStyle = '#C0182A';
      ctx.fillRect(x, y, w, 2);
      ctx.fillRect(x, y, 2, h);
    };
    cm(20, 20, 40, 40); cm(W - 60, 20, 40, 40); cm(20, H - 60, 40, 40); cm(W - 60, H - 60, 40, 40);

    ctx.fillStyle = 'rgba(245,240,232,.4)';
    ctx.font = '500 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('POOKIE JANTA DAL  ·  पूकी जनता दल  ·  OFFICIAL MEMBERSHIP CERTIFICATE', W / 2, 38);

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 36px Georgia,serif';
    ctx.fillText('POOKIE JANTA DAL', W / 2, 85);

    ctx.fillStyle = '#C0182A';
    ctx.fillRect(W / 2 - 120, 94, 240, 2);

    ctx.fillStyle = 'rgba(245,240,232,.45)';
    ctx.font = '300 13px sans-serif';
    ctx.fillText('By the Youth · Est. 2026', W / 2, 120);
    ctx.fillStyle = 'rgba(245,240,232,.25)';
    ctx.font = 'italic 12px Georgia,serif';
    ctx.fillText('"Rant nahi. Nirman chahiye."', W / 2, 145);

    ctx.fillStyle = '#6B6050';
    ctx.font = '300 13px Georgia,serif';
    ctx.fillText('This is to certify that', W / 2, 210);

    ctx.fillStyle = '#0D0D0D';
    ctx.font = 'bold 52px Georgia,serif';
    ctx.fillText(full, W / 2, 275);
    const tw = ctx.measureText(full).width;
    ctx.fillStyle = '#C0182A';
    ctx.fillRect(W / 2 - tw / 2, 285, tw, 2);

    ctx.fillStyle = '#6B6050';
    ctx.font = '300 13px sans-serif';
    ctx.fillText('is a founding member of Pookie Janta Dal, India', W / 2, 318);

    const dets: [string, string][] = [['STATE', form.state], ['PROFESSION', form.prof.length > 18 ? form.prof.substring(0, 18) + '…' : form.prof], ['MEMBER ID', mid]];
    dets.forEach((d, i) => {
      const x = 80 + i * 250;
      ctx.fillStyle = 'rgba(0,0,0,.04)';
      ctx.beginPath();
      ctx.rect(x, 340, 220, 54);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#C0182A';
      ctx.font = '500 9px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(d[0], x + 12, 358);
      ctx.fillStyle = '#1A1806';
      ctx.font = '500 13px sans-serif';
      ctx.fillText(d[1], x + 12, 378);
      ctx.textAlign = 'center';
    });

    ctx.fillStyle = 'rgba(0,0,0,.12)';
    ctx.fillRect(60, 420, W - 120, 1);
    ctx.fillStyle = '#6B6050';
    ctx.font = '500 9px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('DATE OF ENROLMENT', 80, 445);
    ctx.textAlign = 'center';
    ctx.fillText('RANT NAHI · NIRMAN CHAHIYE', W / 2, 445);
    ctx.textAlign = 'right';
    ctx.fillText('pjdindia.in', W - 80, 445);
    ctx.fillStyle = '#1A1806';
    ctx.font = '500 12px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(dt, 80, 462);
    ctx.textAlign = 'right';
    ctx.fillText('Ab hum banayenge', W - 80, 462);

    ctx.beginPath();
    ctx.arc(W / 2, H - 72, 44, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(192,24,42,.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = 'rgba(192,24,42,.06)';
    ctx.fill();
    ctx.fillStyle = '#C0182A';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PJD', W / 2, H - 78);
    ctx.font = '8px monospace';
    ctx.fillStyle = 'rgba(192,24,42,.7)';
    ctx.fillText('MEMBER · 2026', W / 2, H - 65);
    ctx.fillText('EST. 2026', W / 2, H - 54);

    setCertVisible(true);
    setIsLoading(false);
    
    showPopupMsg('Welcome to PJD!', 'Your membership certificate has been generated successfully.', 'success');

    setTimeout(() => {
      canvasRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  };

  const dlCert = () => {
    const a = document.createElement('a');
    a.download = `PJD_Certificate_${form.fn}_${form.ln}.png`;
    a.href = canvasRef.current!.toDataURL('image/png');
    a.click();
  };

 return (
    <section className={styles.sec} id="membership">
      {/* Popup Overlay UI */}
      {popup.visible && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 
          backgroundColor: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', 
          justifyContent: 'center', zIndex: 9999, backdropFilter: 'blur(4px)', padding: '20px'
        }}>
          <div style={{
            backgroundColor: '#0D0D0D', color: '#F5F0E8', padding: '32px', 
            borderRadius: '12px', border: popup.type === 'error' ? '1px solid #C0182A' : '1px solid #22c55e',
            width: '100%', maxWidth: '420px', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>
              {popup.type === 'error' ? '⚠️' : '✅'}
            </div>
            <h3 style={{ fontSize: '20px', marginBottom: '12px', fontWeight: 'bold' }}>
              {popup.title}
            </h3>
            <p style={{ fontSize: '14px', color: 'rgba(245, 240, 232, 0.7)', marginBottom: '24px', lineHeight: '1.5' }}>
              {popup.message}
            </p>
            <button 
              className="btn btn-beige" 
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => setPopup({ ...popup, visible: false })}
            >
              Okay, Got it
            </button>
          </div>
        </div>
      )}

      <div className={styles.inner}>
        <div className="sec-eyebrow" style={{ color: 'rgba(255,255,255,0.5)' }}>National Membership</div>
        <h2 className={styles.h2}>JOIN PJD.<br /><em>Get Your Certificate.</em></h2>
        <p className={styles.sub}>
          Not lazy. Not a cockroach. Aspirational, evidence-driven, and done waiting for someone
          else to build this country. By the Youth, For the Youth.
        </p>

        <div className={styles.grid}>
          <div>
            <div className={styles.form}>
              <div className={styles.twoCol}>
                <div className="form-field" style={{ marginBottom: '16px' }}>
                  <label style={{ color: 'rgba(255,255,255,0.4)' }}>First Name</label>
                  <input className={styles.input} type="text" placeholder="Rahul" value={form.fn} onChange={(e) => update('fn', e.target.value)} />
                </div>
                <div className="form-field" style={{ marginBottom: '16px' }}>
                  <label style={{ color: 'rgba(255,255,255,0.4)' }}>Last Name</label>
                  <input className={styles.input} type="text" placeholder="Sharma" value={form.ln} onChange={(e) => update('ln', e.target.value)} />
                </div>
              </div>
              <div className="form-field" style={{ marginBottom: '16px' }}>
                <label style={{ color: 'rgba(255,255,255,0.4)' }}>Email</label>
                <input className={styles.input} type="email" placeholder="rahul@email.com" value={form.email} onChange={(e) => update('email', e.target.value)} />
              </div>
              <div className={styles.twoCol}>
                <div className="form-field" style={{ marginBottom: '16px' }}>
                  <label style={{ color: 'rgba(255,255,255,0.4)' }}>State</label>
                  <select className={styles.input} value={form.state} onChange={(e) => update('state', e.target.value)}>
                    <option value="">Select state</option>
                    {STATES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-field" style={{ marginBottom: '16px' }}>
                  <label style={{ color: 'rgba(255,255,255,0.4)' }}>Profession</label>
                  <select className={styles.input} value={form.prof} onChange={(e) => update('prof', e.target.value)}>
                    <option value="">Select</option>
                    {PROFESSIONS.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-field" style={{ marginBottom: '20px' }}>
                <label style={{ color: 'rgba(255,255,255,0.4)' }}>Top Issue You Care About</label>
                <select className={styles.input} value={form.issue} onChange={(e) => update('issue', e.target.value)}>
                  <option value="">Select</option>
                  {ISSUES_LIST.map((i) => <option key={i}>{i}</option>)}
                </select>
              </div>
              
              <button 
                disabled={isLoading} 
                className="btn btn-beige" 
                style={{ width: '100%', justifyContent: 'center', fontSize: '13px', opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }} 
                onClick={makeCert}
              >
                {isLoading ? 'Processing...' : 'Generate My Membership Certificate'}
              </button>
            </div>

            {/* 👇 FIX: Sirf ek canvas rakha hai. Isko bas hide/show karenge CSS se, destroy nahi karenge */}
            <div style={{ display: certVisible ? 'block' : 'none', marginTop: '24px' }}>
              <canvas ref={canvasRef} width={900} height={620} style={{ width: '100%', height: 'auto', borderRadius: '8px' }} />
              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button className="btn btn-beige" onClick={dlCert}>Download Certificate</button>
                <button className="btn btn-outline" onClick={() => setCertVisible(false)}>Close</button>
              </div>
            </div>

          </div>

          <div className={styles.perks}>
            {[
              { icon: '📜', title: 'Official membership certificate', text: 'Auto-generated with your name, unique member ID. Downloadable PNG.' },
              { icon: '🗺️', title: 'State unit access', text: 'Join your state chapter, attend Jan Sunwais, lead local issue campaigns.' },
              { icon: '⚖️', title: 'Free RTI support', text: 'PJD Legal Force files RTIs on your behalf. Every result published publicly.' },
              { icon: '📊', title: 'Weekly results report', text: 'Every Sunday: what we filed, who responded, what changed. Rant nahi — result chahiye.' },
              { icon: '🎓', title: 'Professional wing membership', text: 'Engineers, doctors, lawyers, farmers, aspirants — your wing, your issue mandate.' },
            ].map((p) => (
              <div key={p.title} className={styles.perk}>
                <div className={styles.perkDot}>{p.icon}</div>
                <div>
                  <div className={styles.perkTitle}>{p.title}</div>
                  <div className={styles.perkText}>{p.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}