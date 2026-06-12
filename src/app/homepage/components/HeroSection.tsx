'use client';

import React, { useEffect, useRef, useState } from 'react';

const terminalLines = [
  { delay: 0, text: '$ futcatively verify --skill=react --level=senior', type: 'cmd' },
  { delay: 800, text: '✓ GitHub analysis: 847 commits, 12 OSS projects', type: 'success' },
  { delay: 1600, text: '✓ Code quality score: 94/100', type: 'success' },
  { delay: 2400, text: '✓ Technical interview: passed', type: 'success' },
  { delay: 3200, text: '→ Badge issued: Verified Senior React Engineer', type: 'badge' },
  { delay: 4000, text: '$ project.complete --id=PRJ-2847 --pay=now', type: 'cmd' },
  { delay: 4800, text: '✓ $3,200 released to wallet instantly', type: 'success' },
  { delay: 5600, text: '✓ Platform fee: 8% ($256) — not 20%', type: 'highlight' },
];

export default function HeroSection() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [cursorVisible, setCursorVisible] = useState(true);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalLines.forEach((line, i) => {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => [...prev, i]);
        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
      }, line.delay + 600);
      return () => clearTimeout(timer);
    });
  }, []);

  const getLineColor = (type: string) => {
    switch (type) {
      case 'cmd': return 'text-accent';
      case 'success': return 'text-success';
      case 'badge': return 'text-purple-400';
      case 'highlight': return 'text-yellow-400';
      default: return 'text-foreground/70';
    }
  };

  const stats = [
    { value: '12,400+', label: 'Verified Devs' },
    { value: '8%', label: 'Platform Fee' },
    { value: '94/100', label: 'Avg Code Score' },
    { value: '$4.2M', label: 'Paid to Devs' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient pt-24 pb-16">
      {/* Atmospheric Grid */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Radial glow orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full blur-[120px] bg-accent/5 pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[100px] bg-accent-2/6 pointer-events-none animate-float-2" />

      {/* Vertical scan line */}
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent animate-sys-scan pointer-events-none" />

      <div className="relative z-10 max-w-container mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

          {/* Left: Typography */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Status Badge */}
            <div
              className="flex items-center gap-3 reveal-item is-visible"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="badge-cyan px-3 py-1.5 rounded-full text-xs font-mono-code font-medium flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
                Now in Public Beta — Arabic &amp; English
              </span>
              <span className="badge-violet px-3 py-1.5 rounded-full text-xs font-mono-code font-medium hidden sm:inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse-glow" />
                Dev-First Platform
              </span>
            </div>

            {/* Headline */}
            <div className="reveal-item is-visible delay-100">
              <h1 className="font-display font-extrabold leading-[0.88] tracking-tighter hero-title">
                <span className="block text-[clamp(3rem,8vw,7rem)] gradient-text-scan">
                  Build. Ship.
                </span>
                <span className="block text-[clamp(3rem,8vw,7rem)] text-foreground">
                  Get Paid
                </span>
                <span className="block text-[clamp(3rem,8vw,7rem)] gradient-text-cyan">
                  Fairly.
                </span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="reveal-item is-visible delay-200 text-lg md:text-xl text-muted leading-relaxed max-w-xl font-body">
              The developer-first freelance platform built for the Arab world and beyond —
              with code quality verification, <span className="text-accent font-semibold">8% fee</span> (not 20%),
              and tools built by engineers, for engineers.
            </p>

            {/* CTAs */}
            <div className="reveal-item is-visible delay-300 flex flex-wrap gap-4 items-center">
              <a
                href="/login?role=developer"
                className="btn-primary px-7 py-3.5 text-base font-bold flex items-center gap-2.5 animate-glow-pulse"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                Join as Developer
              </a>
              <a
                href="/login?role=client"
                className="btn-secondary px-7 py-3.5 text-base font-semibold flex items-center gap-2.5"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
                Hire a Developer
              </a>
            </div>

            {/* Trust indicators */}
            <div className="reveal-item is-visible delay-400 flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-success">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                No credit card required
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-success">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Free for 6 months
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-success">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Arabic &amp; English
              </div>
            </div>
          </div>

          {/* Right: Terminal UI */}
          <div className="lg:col-span-5 reveal-scale is-visible delay-300">
            <div className="relative">
              {/* Glow behind terminal */}
              <div className="absolute inset-0 bg-accent/5 blur-3xl rounded-3xl" />

              {/* Terminal Window */}
              <div className="terminal-window relative animate-float">
                {/* Terminal Header */}
                <div className="terminal-header">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs font-mono-code text-muted">futcatively — developer terminal</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
                    <span className="text-xs font-mono-code text-success">live</span>
                  </div>
                </div>

                {/* Terminal Body */}
                <div
                  ref={terminalRef}
                  className="p-5 space-y-2 overflow-y-auto max-h-72 scroll-smooth"
                  style={{ scrollbarWidth: 'none' }}
                >
                  {terminalLines.map((line, i) => (
                    <div
                      key={i}
                      className={`text-sm font-mono-code transition-all duration-500 ${
                        visibleLines.includes(i)
                          ? 'opacity-100 translate-y-0' :'opacity-0 translate-y-2'
                      } ${getLineColor(line.type)}`}
                    >
                      {line.text}
                    </div>
                  ))}
                  {/* Cursor */}
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-mono-code text-accent">$</span>
                    <span className="inline-block w-2 h-4 bg-accent animate-blink ml-1" />
                  </div>
                </div>
              </div>

              {/* Floating Badge Card */}
              <div className="absolute -bottom-6 -left-6 glass-panel rounded-xl p-3 animate-float-2 hidden sm:block">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="2" className="w-4 h-4">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-mono-code text-accent font-semibold">Quality Verified</div>
                    <div className="text-xs text-muted">Score: 94/100</div>
                  </div>
                </div>
              </div>

              {/* Floating Payment Card */}
              <div className="absolute -top-4 -right-4 glass-panel rounded-xl p-3 animate-float hidden sm:block" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-success/10 border border-success/20 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" className="w-4 h-4">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-mono-code text-success font-semibold">+$3,200 Paid</div>
                    <div className="text-xs text-muted">Instant release</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-20 reveal-item is-visible delay-500">
          <div className="section-divider mb-10" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="font-display font-extrabold text-3xl md:text-4xl text-foreground group-hover:text-accent transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-muted mt-1 font-mono-code">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}