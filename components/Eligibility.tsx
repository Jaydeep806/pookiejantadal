'use client';

import { useState } from 'react';
import styles from './Eligibility.module.css';

export default function Eligibility() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const criteria = [
    {
      num: '01',
      title: 'Unemployed by Circumstance. Not by Choice.',
      desc: 'You have the degree. You have the skill. You cleared the exam- or you would have, if it hadn\'t leaked. The system did not fail because you weren\'t good enough. You are unemployed because the infrastructure around you collapsed- the jobs weren\'t created, the exams weren\'t held on time, the opportunities weren\'t distributed fairly. PJD is built for everyone who is still standing despite that. If your unemployment is a result of a broken system and not a lack of ambition- you belong here.',
    },
    {
      num: '02',
      title: 'Aspirational. With a Vision, Not Just a Grievance.',
      desc: 'Anger alone doesn\'t build anything. PJD is not a space for endless rants- it is a space for people who have looked at what is broken and already started thinking about how to fix it. You don\'t need a complete plan. You need a direction. A belief that things can work differently. An intention to be part of the solution, not just a louder version of the problem. If you carry a vision for this country alongside your frustration- you belong here.',
    },
    {
      num: '03',
      title: 'Speaks with Evidence. Connected at Ground Level.',
      desc: 'You know what is happening in your district, your college, your village- not just what is trending. You don\'t just retweet the outrage; you understand the context behind it. You are digitally aware enough to organise, communicate, and amplify- but grounded enough to know that real change happens in real places, with real people. You speak with data when you have it, and with lived experience when you don\'t. Both count. If you are connected to the ground and can carry that ground-level truth into a larger conversation- you belong here.',
    },
  ];

  return (
    <section className={styles.sec} id="eligibility">
      <div className={styles.bg} />
      <div className={styles.inner}>
        <div className="sec-eyebrow" style={{ color: 'var(--red)', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '1rem' }}>
          Eligibility Criteria · Who Can Join Pookie Janta Dal?
        </div>
        <h2 className={styles.q}>
          Who Belongs in Pookie Janta Dal?
        </h2>

        <div className={styles.accordion}>
          {criteria.map((item, i) => (
            <div 
              key={i} 
              className={`${styles.accordionItem} ${openIndex === i ? styles.open : ''}`}
            >
              <button
                className={styles.accordionHeader}
                onClick={() => toggleItem(i)}
                aria-expanded={openIndex === i}
              >
                <span className={styles.number}>{item.num}.</span>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.icon}>{openIndex === i ? '−' : '+'}</span>
              </button>
              
              <div 
                className={styles.accordionContent}
                style={{ 
                  maxHeight: openIndex === i ? '500px' : '0',
                  opacity: openIndex === i ? 1 : 0
                }}
              >
                <div className={styles.accordionText}>
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

      
      </div>
    </section>
  );
}