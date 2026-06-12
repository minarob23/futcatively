'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const steps = [
  { num: '01', title: 'GitHub Deep Analysis', desc: 'We scan commit history, code patterns, PR quality, and OSS contributions — not just star counts.', score: 91, color: '#00D4FF' },
  { num: '02', title: 'Automated Code Review', desc: 'Static analysis across 12 quality dimensions: complexity, test coverage, security, performance.', score: 88, color: '#A78BFA' },
  { num: '03', title: 'Live Technical Interview', desc: 'Real engineers conduct async coding challenges — real-world problems, not memorised LeetCode.', score: 95, color: '#10B981' },
  { num: '04', title: 'Verified Badge Issued', desc: 'Pass all three stages and earn a tamper-proof verification badge tied to your profile.', score: 94, color: '#F59E0B' },
];

const skills = [
  { name: 'React',      level: 'Senior', score: 96, color: '#61DAFB' },
  { name: 'Node.js',    level: 'Senior', score: 92, color: '#68A063' },
  { name: 'TypeScript', level: 'Expert', score: 98, color: '#3178C6' },
  { name: 'PostgreSQL', level: 'Mid',    score: 84, color: '#336791' },
  { name: 'Docker',     level: 'Senior', score: 90, color: '#2496ED' },
  { name: 'GraphQL',    level: 'Mid',    score: 81, color: '#E535AB' },
];

export default function QualityToolsSection() {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setActive(p => (p + 1) % steps.length), 2800);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              setTimeout(() => el.classList.add('is-visible'), i * 80);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: '#080E14', padding: '5rem 0 6rem' }}
    >
      {/* Top border */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.30), transparent)' }} />

      {/* Background image subtle overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'url(/quality-img.png)', backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.07, filter: 'saturate(0.8)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #080E14 0%, rgba(8,14,20,0.6) 50%, #080E14 100%)', zIndex: 1, pointerEvents: 'none' }} />

      <div className="max-w-container mx-auto" style={{ padding: '0 1.5rem', position: 'relative', zIndex: 2 }}>

        {/* ── Header ── */}
        <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(124,58,237,0.10)', border: '1px solid rgba(124,58,237,0.25)',
            padding: '0.35rem 1rem', borderRadius: '9999px', marginBottom: '1.25rem',
            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#A78BFA',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#A78BFA', display: 'inline-block' }} />
            Developer Quality System
          </span>
          <h2 style={{
            fontFamily: 'Manrope, sans-serif', fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1,
            color: '#E8F4FD', letterSpacing: '-0.03em', marginBottom: '1rem',
          }}>
            We verify code quality,<br />
            <span style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #00D4FF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              not just credentials
            </span>
          </h2>
          <p style={{ color: 'rgba(232,244,253,0.55)', fontSize: '1rem', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7, fontFamily: 'DM Sans, sans-serif' }}>
            A 4-stage technical verification process that takes 48 hours. Clients pay more. Developers earn more.
          </p>
        </div>

        {/* ── Main content: illustration + steps ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem', marginBottom: '3rem', alignItems: 'start' }} className="quality-grid">

          {/* Left: Illustration + score card */}
          <div className="reveal-item">
            <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(124,58,237,0.15)' }}>
              <img src="/quality-img.png" alt="Code quality dashboard" style={{ width: '100%', display: 'block', filter: 'brightness(0.88) saturate(1.1)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,14,20,0.85) 0%, transparent 50%)' }} />

              {/* Score badges over image */}
              <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                {steps.map((s, i) => (
                  <div key={i} style={{
                    background: 'rgba(8,14,20,0.85)', backdropFilter: 'blur(8px)',
                    border: `1px solid ${s.color}30`, borderRadius: '10px', padding: '0.5rem 0.8rem',
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    boxShadow: active === i ? `0 0 14px ${s.color}40` : 'none',
                    transition: 'box-shadow 0.4s ease',
                  }}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: s.color }}>Step {s.num}</span>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '0.9rem', color: s.color }}>{s.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Steps */}
          <div className="reveal-item" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {steps.map((s, i) => (
              <motion.button
                key={i}
                onClick={() => setActive(i)}
                whileHover={{ scale: 1.01 }}
                style={{
                  textAlign: 'left', background: active === i ? `rgba(${s.color === '#00D4FF' ? '0,212,255' : s.color === '#A78BFA' ? '167,139,250' : s.color === '#10B981' ? '16,185,129' : '245,158,11'},0.06)` : 'rgba(12,20,34,0.70)',
                  border: `1px solid ${active === i ? s.color + '35' : 'rgba(255,255,255,0.06)'}`,
                  borderRadius: '14px', padding: '1.1rem 1.25rem', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: s.color, minWidth: '2rem', paddingTop: '0.15rem', opacity: 0.8 }}>{s.num}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                      <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: active === i ? '#E8F4FD' : 'rgba(232,244,253,0.70)' }}>{s.title}</span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 800, fontSize: '0.85rem', color: s.color }}>{s.score}</span>
                    </div>
                    {active === i && (
                      <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }}
                        style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.82rem', color: 'rgba(232,244,253,0.50)', lineHeight: 1.6, marginBottom: '0.6rem' }}>
                        {s.desc}
                      </motion.p>
                    )}
                    {/* Progress bar */}
                    <div style={{ height: 3, borderRadius: 99, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                      <motion.div
                        style={{ height: '100%', borderRadius: 99, background: `linear-gradient(90deg, ${s.color}, ${s.color}80)` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.score}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.1, ease: EASE }}
                      />
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* ── Skill badges row ── */}
        <div className="reveal-item skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
          {skills.map((sk, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              style={{
                background: 'rgba(12,20,34,0.85)', border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '12px', padding: '0.9rem 1rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#E8F4FD' }}>{sk.name}</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.70rem', color: sk.color, fontWeight: 700 }}>{sk.score}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: 'rgba(232,244,253,0.35)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{sk.level}</span>
              </div>
              <div style={{ height: 3, borderRadius: 99, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                <motion.div
                  style={{ height: '100%', borderRadius: 99, background: sk.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${sk.score}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: EASE }}
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}