'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const features = [
  { feature: 'Platform commission fee',   futcatively: '8%',  upwork: '20%', fiverr: '20%', highlight: true },
  { feature: 'Developer earns',           futcatively: '92%', upwork: '80%', fiverr: '80%', highlight: true },
  { feature: 'Arabic language support',   futcatively: true,  upwork: false, fiverr: false,  highlight: true },
  { feature: 'Code quality verification', futcatively: true,  upwork: false, fiverr: false,  highlight: true },
  { feature: 'Instant payment release',   futcatively: true,  upwork: false, fiverr: false },
  { feature: 'Technical skill assessment',futcatively: true,  upwork: false, fiverr: false },
  { feature: 'GitHub portfolio sync',     futcatively: true,  upwork: false, fiverr: false },
  { feature: 'Code review escrow',        futcatively: true,  upwork: false, fiverr: false },
  { feature: 'FQS scoring system',        futcatively: true,  upwork: false, fiverr: false },
];

const advantages = [
  { icon: '🛡️', title: 'Triple Verification', desc: 'GitHub + automated review + live challenge. Only top 6% pass.', accent: '#00D4FF' },
  { icon: '💸', title: 'Lowest Fees', desc: '8% vs 20% on Upwork/Fiverr. $1,200 more per $10K project.', accent: '#10B981' },
  { icon: '⚡', title: '0.3s Payments', desc: 'Milestone approved → money in your wallet instantly.', accent: '#A78BFA' },
  { icon: '🌍', title: 'Built for Arabs', desc: 'Arabic UI, Arabic contracts, MENA-optimised matching.', accent: '#F59E0B' },
];

function renderCell(val: string | boolean, isFut = false) {
  if (val === true)
    return <span style={{ color: '#10B981', fontSize: '1.1rem' }}>✓</span>;
  if (val === false)
    return <span style={{ color: 'rgba(232,244,253,0.20)', fontSize: '1.1rem' }}>✗</span>;
  return <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: '0.82rem', color: isFut ? '#00D4FF' : 'rgba(232,244,253,0.45)' }}>{val}</span>;
}

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      id="why-us"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: '#0c1520', paddingTop: '5rem', paddingBottom: '6rem' }}
    >
      {/* Top border glow */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.25), transparent)' }} />

      {/* Background radial glow */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,212,255,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="max-w-container mx-auto" style={{ padding: '0 1.5rem' }}>

        {/* ── Section Header ── */}
        <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(0,212,255,0.07)', border: '1px solid rgba(0,212,255,0.18)',
            padding: '0.35rem 1rem', borderRadius: '9999px', marginBottom: '1.25rem',
            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#00D4FF',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00D4FF', display: 'inline-block' }} />
            Why Choose Futcatively
          </span>
          <h2 style={{
            fontFamily: 'Manrope, sans-serif', fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1,
            color: '#E8F4FD', letterSpacing: '-0.03em', marginBottom: '1rem',
          }}>
            Built for developers,<br />
            <span style={{ background: 'linear-gradient(135deg, #00D4FF 0%, #A78BFA 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              not gig workers
            </span>
          </h2>
          <p style={{ color: 'rgba(232,244,253,0.55)', fontSize: '1.05rem', maxWidth: '560px', margin: '0 auto', lineHeight: 1.7, fontFamily: 'DM Sans, sans-serif' }}>
            Upwork and Fiverr were built for general freelancing. Futcatively is built
            specifically for software engineers.
          </p>
        </div>

        {/* ── HERO IMAGE + Advantages grid ── */}
        <div className="reveal-item why-us-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', marginBottom: '3.5rem', alignItems: 'center' }}>
          {/* Generated illustration */}
          <div style={{ borderRadius: '20px', overflow: 'hidden', position: 'relative', boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,212,255,0.10)' }}>
            <img
              src="/why-us-img.png"
              alt="Developer verification profiles"
              style={{ width: '100%', display: 'block', borderRadius: '20px', filter: 'brightness(0.92) saturate(1.1)' }}
            />
            {/* Subtle overlay at bottom */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, #0c1520, transparent)', borderRadius: '0 0 20px 20px' }} />
            {/* Floating stat pills */}
            <div style={{ position: 'absolute', bottom: '1.25rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', zIndex: 5 }}>
              {[['Top 6%', 'Pass Rate'], ['94/100', 'Code Score'], ['12,400+', 'Verified Devs']].map(([v, l]) => (
                <div key={v} style={{ background: 'rgba(8,14,20,0.80)', backdropFilter: 'blur(8px)', border: '1px solid rgba(0,212,255,0.18)', borderRadius: '9999px', padding: '0.4rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, color: '#00D4FF', fontSize: '0.9rem' }}>{v}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: 'rgba(232,244,253,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Advantages grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {advantages.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                style={{
                  background: 'rgba(12,20,34,0.85)',
                  border: `1px solid ${a.accent}22`,
                  borderRadius: '16px',
                  padding: '1.25rem',
                  cursor: 'default',
                }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: '0.6rem' }}>{a.icon}</div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#E8F4FD', marginBottom: '0.35rem' }}>{a.title}</div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.82rem', color: 'rgba(232,244,253,0.50)', lineHeight: 1.5 }}>{a.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Comparison Table ── */}
        <motion.div
          className="reveal-item"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div style={{ background: 'rgba(6,12,22,0.92)', border: '1px solid rgba(0,212,255,0.12)', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}>
            {/* Terminal header */}
            <div style={{ padding: '0.75rem 1.25rem', background: 'rgba(0,8,18,0.60)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,95,87,0.70)' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,189,46,0.70)' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(40,200,64,0.70)' }} />
              <span style={{ flex: 1, textAlign: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.70rem', color: 'rgba(232,244,253,0.30)' }}>compare.platforms()</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.60rem', color: '#10B981' }}>// futcatively wins every row</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', background: 'transparent' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <th style={{ textAlign: 'left', padding: '0.9rem 1.5rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: 'rgba(232,244,253,0.30)', width: '45%' }}>// feature</th>
                    <th style={{ textAlign: 'center', padding: '0.9rem 1rem', fontSize: '0.82rem', fontWeight: 700, color: '#00D4FF', width: '18%' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#00D4FF', display: 'inline-block' }} />
                        Futcatively
                      </div>
                    </th>
                    <th style={{ textAlign: 'center', padding: '0.9rem 1rem', fontSize: '0.82rem', fontWeight: 500, color: 'rgba(232,244,253,0.35)', width: '18%' }}>Upwork</th>
                    <th style={{ textAlign: 'center', padding: '0.9rem 1rem', fontSize: '0.82rem', fontWeight: 500, color: 'rgba(232,244,253,0.35)', width: '18%' }}>Fiverr</th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((row, i) => (
                    <tr key={i} style={{
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                      background: row.highlight ? 'rgba(0,212,255,0.025)' : 'transparent',
                    }}>
                      <td style={{ padding: '0.8rem 1.5rem', fontSize: '0.85rem', color: 'rgba(232,244,253,0.75)', fontFamily: 'DM Sans, sans-serif' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {row.highlight && <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#00D4FF', flexShrink: 0, display: 'inline-block' }} />}
                          {row.feature}
                        </div>
                      </td>
                      <td style={{ padding: '0.8rem 1rem', textAlign: 'center' }}>{renderCell(row.futcatively, true)}</td>
                      <td style={{ padding: '0.8rem 1rem', textAlign: 'center' }}>{renderCell(row.upwork)}</td>
                      <td style={{ padding: '0.8rem 1rem', textAlign: 'center' }}>{renderCell(row.fiverr)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}