'use client';

import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const technologies = [
  { name: 'React',      color: '#61DAFB' },
  { name: 'Node.js',    color: '#68A063' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Python',     color: '#F7C948' },
  { name: 'Rust',       color: '#CE422B' },
  { name: 'Go',         color: '#00ADD8' },
  { name: 'Docker',     color: '#2496ED' },
  { name: 'GraphQL',    color: '#E535AB' },
  { name: 'Kubernetes', color: '#326CE5' },
  { name: 'AWS',        color: '#FF9900' },
  { name: 'PostgreSQL', color: '#336791' },
  { name: 'Redis',      color: '#D82C20' },
  { name: 'Vue.js',     color: '#42B883' },
  { name: 'Angular',    color: '#DD0031' },
  { name: 'Next.js',    color: '#000000' },
  { name: 'Django',     color: '#092E20' },
  { name: 'Laravel',    color: '#FF2D20' },
  { name: 'Flutter',    color: '#02569B' },
  { name: 'Swift',      color: '#FA7343' },
  { name: 'Kotlin',     color: '#7F52FF' },
];

const codeLines = [
  { indent: 0, text: 'const futcatively = {',    color: 'rgba(255,255,255,0.85)' },
  { indent: 1, text: 'platformFee: "3%",',       color: '#10B981' },
  { indent: 1, text: 'supportTeam: "5%",',       color: '#10B981' },
  { indent: 1, text: 'developerKeeps: "92%",',   color: '#00D4FF' },
  { indent: 1, text: 'verified: true,',           color: '#10B981' },
  { indent: 1, text: 'languages: ["ar", "en"],',  color: '#F59E0B' },
  { indent: 1, text: 'activeDevelopers: 12847,',  color: '#00D4FF' },
  { indent: 1, text: 'paymentSpeed: "instant",', color: '#A78BFA' },
  { indent: 1, text: 'avgQualityScore: 94,',     color: '#7C3AED' },
  { indent: 1, text: 'community: "stackoverflow-like",', color: '#F59E0B' },
  { indent: 0, text: '};',                        color: 'rgba(255,255,255,0.85)' },
];

export default function BelowHeroSection() {
  return (
    <section id="below-hero" className="bh-root">

      {/* ── VISUAL DIVIDER IMAGE WITH ENHANCED OVERLAY ── */}
      <div className="bh-image-divider">
        <img
          src="/section-divider.png"
          alt="Technology abstract visual"
          className="bh-image-divider__img"
        />
        
        {/* Enhanced gradient overlays */}
        <div className="bh-image-divider__fade-top" />
        <div className="bh-image-divider__fade-bottom" />
        
        {/* Multiple glow layers for depth */}
        <div className="bh-image-divider__glow" />
        <div className="bh-image-divider__glow-accent" />
        <div className="bh-image-divider__glow-purple" />
        
        {/* Animated grid overlay */}
        <div className="bh-image-divider__grid" />
        
        {/* Floating particles */}
        <div className="bh-particles">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="bh-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${8 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        {/* Centered content overlay */}
        <div className="bh-image-content">
          {/* Main headline over image */}
          <motion.div
            className="bh-image-headline"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="bh-image-headline__title">
              Built for <span style={{ 
                background: 'linear-gradient(135deg, #00F5FF 0%, #00D4FF 50%, #A78BFA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'brightness(1.3) drop-shadow(0 0 20px rgba(0,245,255,0.5))'
              }}>Excellence</span>
            </h2>
            <p className="bh-image-headline__subtitle">
              Where code quality meets fair compensation
            </p>
          </motion.div>

          {/* Floating stat chips - repositioned for better coverage */}
          <div className="bh-chip-row">
            {[
              { icon: '⚡', v: 'Instant', l: 'Payment Speed', color: '#00D4FF' },
              { icon: '🛡️', v: '94/100', l: 'Avg Code Score', color: '#A78BFA' },
              { icon: '💰', v: '92%', l: 'Dev Keeps', color: '#10B981' },
              { icon: '👥', v: '12.8K', l: 'Developers', color: '#F59E0B' },
            ].map((c, i) => (
              <motion.div
                key={i}
                className="bh-chip liquid-glass"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: EASE }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <span className="bh-chip__icon">{c.icon}</span>
                <span className="bh-chip__val" style={{ color: c.color }}>{c.v}</span>
                <span className="bh-chip__lbl">{c.l}</span>
              </motion.div>
            ))}
          </div>

          {/* Additional feature badges */}
          <motion.div
            className="bh-feature-badges"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          >
            {[
              { icon: '🚀', text: 'Instant Onboarding' },
              { icon: '🔒', text: 'Secure Escrow' },
              { icon: '🌍', text: 'Global Reach' },
              { icon: '💬', text: 'Community Support' },
            ].map((badge, i) => (
              <motion.div
                key={i}
                className="bh-feature-badge"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <span className="bh-feature-badge__icon">{badge.icon}</span>
                <span className="bh-feature-badge__text">{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Animated border glow */}
        <div className="bh-image-divider__border-glow" />
      </div>

      {/* ── DEVELOPER TAGLINE BANNER ── */}
      <motion.div 
        className="bh-dev-banner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="bh-dev-banner__container">
          {/* Animated particles background */}
          <div className="bh-dev-banner__particles">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="bh-dev-banner__particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${10 + Math.random() * 10}s`
                }}
              />
            ))}
          </div>

          {/* Left icon with pulse effect */}
          <motion.div 
            className="bh-dev-banner__icon-wrapper"
            initial={{ opacity: 0, scale: 0.5, x: -50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          >
            <div className="bh-dev-banner__icon-pulse" />
            <div className="bh-dev-banner__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
            </div>
          </motion.div>

          {/* Main content with enhanced styling */}
          <motion.div 
            className="bh-dev-banner__content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          >
            {/* Top badge */}
            <motion.div 
              className="bh-dev-banner__badge"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
            >
              <span className="bh-dev-banner__badge-dot" />
              <span>Developer-First Platform</span>
            </motion.div>

            {/* Main title with stagger animation */}
            <h3 className="bh-dev-banner__title">
              <motion.span 
                className="bh-dev-banner__title-line"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              >
                <span className="bh-dev-banner__title-part">Built by</span>
                <span className="bh-dev-banner__title-highlight">Developers</span>
              </motion.span>
              <motion.span 
                className="bh-dev-banner__title-separator"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.7, ease: EASE }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </motion.span>
              <motion.span 
                className="bh-dev-banner__title-line"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
              >
                <span className="bh-dev-banner__title-part">Designed for</span>
                <span className="bh-dev-banner__title-highlight">Developers</span>
              </motion.span>
            </h3>

            {/* Subtitle with typing effect feel */}
            <motion.p 
              className="bh-dev-banner__subtitle"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
            >
              We understand your workflow because we live it every day
            </motion.p>

            {/* Feature pills */}
            <motion.div 
              className="bh-dev-banner__features"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
            >
              {[
                { icon: '⚡', text: 'Lightning Fast' },
                { icon: '🔒', text: 'Secure by Default' },
                { icon: '🎯', text: 'Developer-Focused' },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  className="bh-dev-banner__feature-pill"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 1 + i * 0.1, ease: EASE }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <span className="bh-dev-banner__feature-icon">{feature.icon}</span>
                  <span className="bh-dev-banner__feature-text">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right icon with pulse effect */}
          <motion.div 
            className="bh-dev-banner__icon-wrapper"
            initial={{ opacity: 0, scale: 0.5, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          >
            <div className="bh-dev-banner__icon-pulse" />
            <div className="bh-dev-banner__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
          </motion.div>

          {/* Animated scan line */}
          <div className="bh-dev-banner__scanline" />

          {/* Corner accents */}
          <div className="bh-dev-banner__corner bh-dev-banner__corner--tl" />
          <div className="bh-dev-banner__corner bh-dev-banner__corner--tr" />
          <div className="bh-dev-banner__corner bh-dev-banner__corner--bl" />
          <div className="bh-dev-banner__corner bh-dev-banner__corner--br" />

          {/* Animated glow backgrounds */}
          <div className="bh-dev-banner__glow bh-dev-banner__glow--left" />
          <div className="bh-dev-banner__glow bh-dev-banner__glow--right" />
          <div className="bh-dev-banner__glow bh-dev-banner__glow--center" />
        </div>
      </motion.div>

      {/* ── TECH STACK MARQUEE ── */}
      <div className="bh-tech-section">
        <p className="bh-tech-label">
          <span className="bh-tech-label__line"/>&nbsp;
          Verified across every major stack
          &nbsp;<span className="bh-tech-label__line"/>
        </p>
        <div className="bh-marquee-wrap">
          {/* Left fade */}
          <div className="bh-marquee-fade bh-marquee-fade--left"/>
          <div className="bh-marquee-fade bh-marquee-fade--right"/>
          {/* Double track for seamless loop */}
          <div className="bh-marquee">
            {[...technologies, ...technologies].map((t, i) => (
              <div key={i} className="bh-tech-pill">
                <span className="bh-tech-pill__dot" style={{ background: t.color }}/>
                <span className="bh-tech-pill__name">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ANIMATED CODE BLOCK ── */}
      <div className="bh-code-section">
        <motion.div
          className="bh-code-card liquid-glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {/* Window chrome */}
          <div className="bh-code-card__bar">
            <span className="bh-code-card__dot bh-code-card__dot--r"/>
            <span className="bh-code-card__dot bh-code-card__dot--y"/>
            <span className="bh-code-card__dot bh-code-card__dot--g"/>
            <span className="bh-code-card__file">platform.config.ts</span>
          </div>
          {/* Code */}
          <div className="bh-code-card__body">
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                className="bh-code-line"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08, ease: EASE }}
              >
                <span className="bh-code-line__num">{i + 1}</span>
                <span
                  className="bh-code-line__text"
                  style={{
                    color: line.color,
                    paddingLeft: `${line.indent * 1.5}rem`,
                  }}
                >
                  {line.text}
                </span>
              </motion.div>
            ))}
            {/* Cursor */}
            <div className="bh-code-cursor">
              <span className="bh-code-cursor__num">11</span>
              <span className="bh-code-cursor__bar"/>
            </div>
          </div>
        </motion.div>

        {/* Right: Feature highlights */}
        <div className="bh-highlights">
          {[
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5" className="w-6 h-6">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              ),
              title: 'Triple-layer verification',
              desc: 'GitHub scan → automated code review → live technical challenge. Only top 6% pass.',
              accent: '#00D4FF',
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="1.5" className="w-6 h-6">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
              ),
              title: 'Developers keep 92%',
              desc: '8% total fee: 3% platform operations + 5% support team (fastest completion bonus). Upwork takes 20%. Save $1,200 per $10K project.',
              accent: '#10B981',
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="1.5" className="w-6 h-6">
                  <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
                </svg>
              ),
              title: 'Instant payments',
              desc: 'Milestone approved → money in wallet in 0.3 seconds. Not 5–7 business days. Crypto-fast.',
              accent: '#A78BFA',
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5" className="w-6 h-6">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              ),
              title: 'Community-driven support',
              desc: 'StackOverflow-like community. Get help from 12K+ developers, share knowledge, showcase projects. No waiting for support tickets.',
              accent: '#F59E0B',
            },
          ].map((h, i) => (
            <motion.div
              key={i}
              className="bh-highlight"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: EASE }}
            >
              <div className="bh-highlight__icon" style={{ background: `${h.accent}14`, border: `1px solid ${h.accent}28` }}>
                {h.icon}
              </div>
              <div>
                <h3 className="bh-highlight__title">{h.title}</h3>
                <p className="bh-highlight__desc">{h.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── PLATFORM STATS ── */}
      <div className="bh-stats-section">
        <motion.div
          className="bh-stats-grid"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {[
            { 
              value: '12,847', 
              label: 'Active Developers',
              sublabel: 'Verified & Ready',
              icon: '👨‍💻',
              color: '#00D4FF'
            },
            { 
              value: '$8.4M', 
              label: 'Paid to Developers',
              sublabel: 'Last 30 days',
              icon: '💰',
              color: '#10B981'
            },
            { 
              value: '1,247', 
              label: 'Active Projects',
              sublabel: 'Right now',
              icon: '🚀',
              color: '#A78BFA'
            },
            { 
              value: '94/100', 
              label: 'Avg Quality Score',
              sublabel: 'Top 6% only',
              icon: '⭐',
              color: '#F59E0B'
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="bh-stat-card liquid-glass"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
            >
              <div className="bh-stat-card__icon" style={{ background: `${stat.color}14`, border: `1px solid ${stat.color}28` }}>
                <span style={{ fontSize: '2rem' }}>{stat.icon}</span>
              </div>
              <div className="bh-stat-card__value" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="bh-stat-card__label">{stat.label}</div>
              <div className="bh-stat-card__sublabel">{stat.sublabel}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
