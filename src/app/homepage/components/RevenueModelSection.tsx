'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const plans = [
  {
    name: 'Developer',
    tag: 'Most Popular',
    tagColor: '#00D4FF',
    fee: '8%',
    feeDesc: 'per project',
    price: 'Free to join',
    features: ['Verified developer badge', 'Unlimited project bids', 'Instant payment release', 'Arabic & English profile', 'GitHub portfolio sync', 'Priority support', 'Code review escrow'],
    cta: 'Join as Developer',
    highlight: true,
  },
  {
    name: 'Client',
    tag: 'For Companies',
    tagColor: '#7C3AED',
    fee: '3%',
    feeDesc: 'client processing',
    price: 'Free to post',
    features: ['Post unlimited jobs', 'Access verified developers only', 'Code quality reports', 'Milestone-based escrow', 'Arabic contract templates'],
    cta: 'Post a Project',
    highlight: false,
  },
  {
    name: 'Enterprise',
    tag: 'Custom',
    tagColor: '#F59E0B',
    fee: '0%',
    feeDesc: 'negotiated flat',
    price: 'Custom pricing',
    features: ['Everything in Client', 'Dedicated talent pool', 'Custom SLA agreements', 'White-label option', 'Priority dev matching'],
    cta: 'Contact Sales',
    highlight: false,
  },
];

const comparison = [
  { platform: 'Futcatively', fee: 8,  color: '#00D4FF', barPct: 8  },
  { platform: 'Upwork',      fee: 20, color: '#4A6278', barPct: 20 },
  { platform: 'Fiverr',      fee: 20, color: '#4A6278', barPct: 20 },
  { platform: 'Toptal',      fee: 40, color: '#4A6278', barPct: 40, label: '~40% markup' },
];

export default function RevenueModelSection() {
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
      id="pricing"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: '#0c1520', padding: '5rem 0 6rem' }}
    >
      {/* Top border glow */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.30), transparent)' }} />

      {/* Background image overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'url(/pricing-img.png)', backgroundSize: 'cover', backgroundPosition: 'center top',
        opacity: 0.06, filter: 'saturate(0.7)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,212,255,0.03) 0%, transparent 70%)', zIndex: 1, pointerEvents: 'none' }} />

      <div className="max-w-container mx-auto" style={{ padding: '0 1.5rem', position: 'relative', zIndex: 2 }}>

        {/* ── Header ── */}
        <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(0,212,255,0.07)', border: '1px solid rgba(0,212,255,0.18)',
            padding: '0.35rem 1rem', borderRadius: '9999px', marginBottom: '1.25rem',
            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#00D4FF',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00D4FF', display: 'inline-block' }} />
            Transparent Revenue Model
          </span>
          <h2 style={{
            fontFamily: 'Manrope, sans-serif', fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1,
            color: '#E8F4FD', letterSpacing: '-0.03em', marginBottom: '1rem',
          }}>
            Simple, fair pricing.<br />
            <span style={{ background: 'linear-gradient(135deg, #00D4FF 0%, #10B981 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              No surprises.
            </span>
          </h2>
          <p style={{ color: 'rgba(232,244,253,0.55)', fontSize: '1rem', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7, fontFamily: 'DM Sans, sans-serif' }}>
            We make money when you make money. Our 8% fee is the lowest in the industry — because developers deserve to keep what they earn.
          </p>
        </div>

        {/* ── Pricing Image Banner ── */}
        <div className="reveal-item" style={{ borderRadius: '20px', overflow: 'hidden', marginBottom: '3rem', position: 'relative', boxShadow: '0 24px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,212,255,0.10)' }}>
          <img src="/pricing-img.png" alt="Pricing plans illustration" style={{ width: '100%', display: 'block', maxHeight: '300px', objectFit: 'cover', objectPosition: 'center', filter: 'brightness(0.85) saturate(1.1)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #0c1520 0%, rgba(12,21,32,0.2) 40%, rgba(12,21,32,0.2) 60%, #0c1520 100%)' }} />
          {/* Fee comparison overlay */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', gap: '1.5rem', alignItems: 'center', zIndex: 5 }}>
            {[{ label: 'Futcatively', fee: '8%', color: '#00D4FF' }, { label: 'Others', fee: '20%', color: 'rgba(232,244,253,0.30)' }].map((item) => (
              <div key={item.label} style={{ textAlign: 'center', background: 'rgba(8,14,20,0.80)', backdropFilter: 'blur(10px)', border: `1px solid ${item.color}30`, borderRadius: '16px', padding: '1rem 1.5rem' }}>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: '2.5rem', color: item.color, lineHeight: 1 }}>{item.fee}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'rgba(232,244,253,0.40)', marginTop: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Fee Comparison bar chart ── */}
        <div className="reveal-item" style={{ background: 'rgba(6,12,22,0.90)', border: '1px solid rgba(0,212,255,0.10)', borderRadius: '16px', padding: '1.5rem 2rem', marginBottom: '2.5rem', boxShadow: '0 16px 40px rgba(0,0,0,0.35)' }}>
          <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#E8F4FD', marginBottom: '1.25rem' }}>Platform Fee Comparison</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {comparison.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '90px', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: 'rgba(232,244,253,0.45)', flexShrink: 0 }}>{item.platform}</div>
                <div style={{ flex: 1, height: '28px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden', position: 'relative' }}>
                  <motion.div
                    style={{ height: '100%', borderRadius: '99px', minWidth: '48px', background: i === 0 ? 'linear-gradient(90deg, #00D4FF, #7C3AED)' : `${item.color}35`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: '0.6rem' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.barPct * 3}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: EASE }}
                  >
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', fontWeight: 700, color: i === 0 ? '#080E14' : 'rgba(232,244,253,0.50)', whiteSpace: 'nowrap' }}>
                      {item.label || `${item.fee}%`}
                    </span>
                  </motion.div>
                </div>
                {i === 0 && (
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#00D4FF', border: '1px solid rgba(0,212,255,0.25)', borderRadius: '4px', padding: '0.15rem 0.5rem', flexShrink: 0 }}>Lowest</span>
                )}
              </div>
            ))}
          </div>
          <div style={{ marginTop: '1.25rem', padding: '0.85rem 1rem', background: 'rgba(0,212,255,0.04)', border: '1px solid rgba(0,212,255,0.12)', borderRadius: '10px' }}>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.82rem', color: 'rgba(232,244,253,0.55)', lineHeight: 1.6 }}>
              <span style={{ color: '#00D4FF', fontWeight: 600 }}>Example:</span> On a $10,000 project, you keep{' '}
              <span style={{ color: '#00D4FF', fontWeight: 700 }}>$9,200</span> with Futcatively vs{' '}
              <span style={{ color: 'rgba(232,244,253,0.35)' }}>$8,000</span> on Upwork. That&apos;s{' '}
              <span style={{ color: '#10B981', fontWeight: 700 }}>$1,200 more</span> in your pocket.
            </p>
          </div>
        </div>

        {/* ── Plan Cards ── */}
        <div className="pricing-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '1.25rem' }}>
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              className="reveal-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              style={{
                background: plan.highlight ? 'rgba(0,212,255,0.04)' : 'rgba(12,20,34,0.85)',
                border: `1px solid ${plan.highlight ? 'rgba(0,212,255,0.22)' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: '18px', padding: '1.5rem',
                boxShadow: plan.highlight ? '0 0 40px rgba(0,212,255,0.08)' : 'none',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {plan.highlight && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #00D4FF, transparent)' }} />}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#E8F4FD', display: 'block', marginBottom: '0.25rem' }}>{plan.name}</span>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: '2.2rem', color: plan.tagColor }}>{plan.fee}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: 'rgba(232,244,253,0.40)' }}>{plan.feeDesc}</span>
                  </div>
                </div>
                <span style={{ background: `${plan.tagColor}15`, border: `1px solid ${plan.tagColor}30`, color: plan.tagColor, padding: '0.3rem 0.75rem', borderRadius: '9999px', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem' }}>
                  {plan.tag}
                </span>
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.80rem', color: 'rgba(232,244,253,0.45)', marginBottom: '1rem' }}>{plan.price}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.25rem' }}>
                {plan.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5" width="14" height="14" style={{ flexShrink: 0 }}><path d="M20 6L9 17l-5-5"/></svg>
                    <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.82rem', color: 'rgba(232,244,253,0.65)' }}>{f}</span>
                  </div>
                ))}
              </div>
              <a href={plan.name === 'Developer' ? '/login?role=developer' : plan.name === 'Client' ? '/login?role=client' : '#waitlist'} style={{
                display: 'block', textAlign: 'center', padding: '0.75rem',
                borderRadius: '10px', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none',
                background: plan.highlight ? 'linear-gradient(135deg, #00D4FF, #0099BB)' : 'rgba(255,255,255,0.06)',
                color: plan.highlight ? '#080E14' : 'rgba(232,244,253,0.80)',
                border: plan.highlight ? 'none' : '1px solid rgba(255,255,255,0.10)',
                transition: 'opacity 0.2s',
              }}>{plan.cta}</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}