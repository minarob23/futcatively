'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4';

const EASE = [0.16, 1, 0.3, 1] as const;

const STATS = [
  { value: '12,400+', label: 'Verified Devs' },
  { value: '8%',      label: 'Platform Fee' },
  { value: '94/100',  label: 'Code Score' },
  { value: '$4.2M',   label: 'Paid Out' },
];

const NAV_LINKS = [
  { label: 'Browse Devs', href: '/developers' },
  { label: 'Browse Companies', href: '/companies' },
  { label: 'Browse Projects', href: '/projects' },
  { label: 'Community', href: '/community' },
  { label: 'About', href: '/about' },
];

const SECTION_DOTS = [
  { id: 'hero',       label: 'Home',        href: '#' },
  { id: 'why-us',    label: 'Why Us',      href: '#why-us' },
  { id: 'features',  label: 'Features',    href: '#features' },
  { id: 'pricing',   label: 'Plans',       href: '#pricing' },
  { id: 'developers',label: 'Community',   href: '#developers' },
  { id: 'waitlist',  label: 'Get Started', href: '#waitlist' },
];

const TERM_LINES = [
  { t: 0,    text: '$ futcatively init --project=aurora', color: '#00D4FF' },
  { t: 700,  text: '✔  deps resolved in 1.2s',           color: '#10B981' },
  { t: 1400, text: '✔  verified devs: 12,400',           color: '#10B981' },
  { t: 2100, text: '→  match: Ahmed K. — Score 94/100',  color: '#A78BFA' },
  { t: 2800, text: '$ project.pay --fee=8% --instant',   color: '#00D4FF' },
  { t: 3500, text: '✔  $3,200 released in 0.3s',         color: '#10B981' },
];

const SNIPPETS = [
  { id: 1, code: 'const dev = verify(engineer)', x: '62%', y: '18%', delay: 0 },
  { id: 2, code: 'await pay({ fee: 0.08 })',     x: '68%', y: '38%', delay: 0.3 },
  { id: 3, code: 'git commit -m "shipped 🚀"',   x: '58%', y: '57%', delay: 0.6 },
  { id: 4, code: '<Match score={94} />',          x: '72%', y: '73%', delay: 0.9 },
];

export default function VideoHeroSection() {
  const videoRef      = useRef<HTMLVideoElement>(null);
  const rafRef        = useRef<number | null>(null);
  const fadingOutRef  = useRef(false);
  const [visibleLines, setVisible]    = useState<number[]>([]);
  const [activeSection, setActiveSection] = useState('hero');

  /* ─── Track active section for dot nav ─────────────────── */
  useEffect(() => {
    const sectionIds = SECTION_DOTS.map(d => d.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach(id => {
      const el = id === 'hero' ? document.querySelector('.vh-root') : document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el as Element);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  /* ─── Custom JS fade system ────────────────────────────── */
  const cancelFade = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const fadeIn = (video: HTMLVideoElement) => {
    cancelFade();
    const duration = 500;
    const startTime = performance.now();
    const startOpacity = video.style.opacity ? parseFloat(video.style.opacity) : 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      video.style.opacity = String(startOpacity + (1 - startOpacity) * progress);
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
      else rafRef.current = null;
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const fadeOut = (video: HTMLVideoElement, onDone: () => void) => {
    cancelFade();
    const duration = 500;
    const startTime = performance.now();
    const startOpacity = video.style.opacity ? parseFloat(video.style.opacity) : 1;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      video.style.opacity = String(startOpacity * (1 - progress));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
      else { rafRef.current = null; onDone(); }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.style.opacity = '0';
    fadingOutRef.current = false;

    const handleCanPlay = () => {
      video.play().catch(() => {});
      fadeIn(video);
    };

    const handleTimeUpdate = () => {
      if (!video.duration) return;
      const remaining = video.duration - video.currentTime;
      if (remaining <= 0.55 && !fadingOutRef.current) {
        fadingOutRef.current = true;
        fadeOut(video, () => {});
      }
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      fadingOutRef.current = false;
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
        fadeIn(video);
      }, 100);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      cancelFade();
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  /* ─── Terminal typewriter ── */
  useEffect(() => {
    const timers = TERM_LINES.map((l, i) =>
      setTimeout(() => setVisible(p => [...p, i]), l.t + 800)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="vh-root">

      {/* ══ VIDEO ══ */}
      <div className="vh-video-wrap">
        <video
          ref={videoRef}
          src={VIDEO_URL}
          className="vh-video vh-video-translate"
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          /* no loop — handled manually */
        />
        <div className="vh-grad-bottom" />
        <div className="vh-grad-left"   />
        <div className="vh-vignette"    />
        <div className="vh-scanlines"   />
      </div>

      {/* ══ 3D GRID ══ */}
      <div className="vh-grid-scene" aria-hidden="true">
        <div className="vh-grid-plane" />
        <div className="vh-grid-fog"   />
        <div className="vh-horizon"    />
      </div>

      {/* ══ FLOATING SNIPPETS ══ */}
      <div className="vh-snippets" aria-hidden="true">
        {SNIPPETS.map(s => (
          <motion.div
            key={s.id}
            className="vh-snippet liquid-glass"
            style={{ left: s.x, top: s.y }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: [0, 0.8, 0.8, 0], y: [12, 0, 0, -12] }}
            transition={{ duration: 6, delay: s.delay + 1, repeat: Infinity, repeatDelay: 2 }}
          >
            <span className="vh-snippet__prompt">›</span>
            {s.code}
          </motion.div>
        ))}
      </div>

      {/* ══ SVG CODING SHAPES ══ */}
      <svg className="vh-svg-shapes" viewBox="0 0 900 700" fill="none" aria-hidden="true">
        <motion.path d="M760 80 L740 80 L740 320 L760 320"
          stroke="rgba(0,212,255,0.22)" strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.5 }} />
        <motion.path d="M820 80 L840 80 L840 320 L820 320"
          stroke="rgba(0,212,255,0.22)" strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.7 }} />
        <motion.polygon points="800,150 840,175 840,225 800,250 760,225 760,175"
          stroke="rgba(124,58,237,0.28)" strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 1 }} />
        <motion.path d="M590 350 C630 350 630 410 700 410 C770 410 770 470 830 470"
          stroke="rgba(0,212,255,0.13)" strokeWidth="1.5" strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, delay: 1.5 }} />
        <motion.circle cx="830" cy="470" r="4" fill="#00D4FF"
          animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
        {[0,1,2,3].map(r => [0,1,2,3,4].map(c => (
          <motion.circle key={`d${r}${c}`}
            cx={590 + c * 28} cy={480 + r * 28} r="1.5"
            fill="rgba(0,212,255,0.18)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 1.5 + (r * 5 + c) * 0.04 }} />
        )))}
      </svg>

      {/* ══ LIQUID-GLASS NAVIGATION ══ */}
      <nav className="vh-nav" aria-label="Main navigation">
        <div className="vh-nav__inner liquid-glass">
          {/* Logo */}
          <a href="/homepage" className="vh-nav__logo">
            <img 
              src="/assets/images/app_logo.png" 
              alt="Futcatively Logo" 
              width="28" 
              height="28"
              style={{ borderRadius: '6px' }}
            />
            <span className="vh-nav__brand">Futcatively</span>
          </a>

          {/* Nav links */}
          <div className="vh-nav__links">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} className="vh-nav__link">{l.label}</a>
            ))}
          </div>

          {/* Actions */}
          <div className="vh-nav__actions">
            <a href="/login" className="vh-nav__signin">Log in</a>
            <a href="/register" className="vh-nav__cta liquid-glass">Get Started</a>
          </div>
        </div>
      </nav>

      {/* ══ LIVE TERMINAL PANEL (desktop only) ══ */}
      <div className="vh-terminal liquid-glass" aria-hidden="true">
        <div className="vh-terminal__bar">
          <span className="vh-terminal__dot vh-terminal__dot--red"/>
          <span className="vh-terminal__dot vh-terminal__dot--yel"/>
          <span className="vh-terminal__dot vh-terminal__dot--grn"/>
          <span className="vh-terminal__title">futcatively — live</span>
          <span className="vh-terminal__live">
            <span className="vh-terminal__live-dot"/>live
          </span>
        </div>
        <div className="vh-terminal__body">
          {TERM_LINES.map((l, i) => (
            <div key={i} className="vh-terminal__line" style={{
              color: l.color,
              opacity: visibleLines.includes(i) ? 1 : 0,
              transform: visibleLines.includes(i) ? 'none' : 'translateY(6px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
            }}>{l.text}</div>
          ))}
          <div className="vh-terminal__cursor">
            <span className="vh-terminal__dollar">$</span>
            <span className="vh-terminal__blink"/>
          </div>
        </div>
      </div>

      {/* ══ HERO CONTENT — bottom-left ══ */}
      <div className="vh-content">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
        >
          <span className="vh-badge liquid-glass">
            <span className="vh-badge__dot"/>
            Public Beta · Arabic &amp; English
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="vh-headline"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          <span className="vh-headline__plain">Build.</span>
          <span className="vh-headline__accent">Ship.</span>
          <span className="vh-headline__plain">Get Paid</span>
          <span className="vh-headline__glow">Fairly.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="vh-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        >
          The developer-first freelance platform for the Arab world —
          code-verified talent, <span className="vh-sub__hl">8% fee</span> (not 20%),
          built by engineers for engineers.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="vh-ctas"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: EASE }}
        >
          <a href="/login?role=developer" id="hero-join-btn" className="vh-btn vh-btn--primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vh-btn__icon">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            Join as Developer
          </a>
          <a href="/login?role=client" id="hero-hire-btn" className="vh-btn vh-btn--ghost liquid-glass">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vh-btn__icon">
              <rect x="2" y="7" width="20" height="14" rx="2"/>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
            </svg>
            Hire a Developer
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="vh-btn__arrow">
              <path d="M3 8h10M9 4l4 4-4 4"/>
            </svg>
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="vh-stats"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
        >
          {STATS.map((s, i) => (
            <div key={i} className="vh-stat">
              <span className="vh-stat__val">{s.value}</span>
              <span className="vh-stat__lbl">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>


      {/* ══ SCROLL INDICATOR ══ */}
      <motion.div className="vh-scroll" aria-hidden="true"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}>
        <div className="vh-scroll__line"/>
        <span className="vh-scroll__txt">Scroll</span>
      </motion.div>

      {/* ══ FLOATING SECTION DOT NAV ══ */}
      <motion.nav
        className="vh-dot-nav"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        aria-label="Page sections"
      >
        {SECTION_DOTS.map(dot => (
          <a
            key={dot.id}
            href={dot.href}
            className={`vh-dot-nav__item ${activeSection === dot.id ? 'vh-dot-nav__item--active' : ''}`}
            title={dot.label}
            aria-label={dot.label}
            onClick={e => {
              if (dot.href === '#') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
              else if (dot.href.startsWith('#')) {
                e.preventDefault();
                document.getElementById(dot.id)?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <span className="vh-dot-nav__dot" />
            <span className="vh-dot-nav__label">{dot.label}</span>
          </a>
        ))}
      </motion.nav>
    </section>
  );
}
