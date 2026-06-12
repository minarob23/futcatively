'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function CtaSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [spotsLeft] = useState(847);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'developer' | 'client'>('developer');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item, .reveal-scale').forEach((el, i) => {
              setTimeout(() => el.classList.add('is-visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  const earlyBenefits = [
    { icon: '🚀', text: 'Free platform access for 6 months' },
    { icon: '🏆', text: 'Priority verification queue (48hrs)' },
    { icon: '💰', text: 'Locked-in 8% rate forever (92% to you)' },
    { icon: '⭐', text: 'Founding member badge on profile' },
    { icon: '💬', text: 'Early access to community features' },
    { icon: '🎯', text: 'Featured in founding cohort showcase' },
  ];

  return (
    <section id="waitlist" ref={sectionRef} className="py-32 relative overflow-hidden" style={{ background: '#080E14' }}>
      {/* Background */}
      <div className="absolute inset-0 bg-cta-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full blur-[150px] bg-accent/5 pointer-events-none" />

      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="max-w-container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 reveal-item">
            <div className="inline-flex items-center gap-2 glass-panel px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
              <span className="font-mono-code text-xs text-muted">
                {spotsLeft.toLocaleString()} of 1,000 early spots remaining
              </span>
              <span className="badge-cyan px-2 py-0.5 rounded text-xs font-mono-code ml-1">
                Founding Cohort
              </span>
            </div>

            <h2 className="font-display font-extrabold text-5xl md:text-7xl text-foreground tracking-tight leading-tight mb-6">
              Be Among the
              <br />
              <span className="gradient-text-cyan">First 1,000</span>
            </h2>
            <p className="text-muted text-xl max-w-2xl mx-auto leading-relaxed">
              Join the founding developer cohort. Free for 6 months, locked-in
              8% rate forever (you keep 92%), and a founding member badge that signals your
              commitment to quality. Only 847 spots remaining.
            </p>
          </div>

          {/* Early Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-12 reveal-item delay-100">
            {earlyBenefits.map((benefit, i) => (
              <div
                key={i}
                className="flex items-center gap-3 glass-panel rounded-xl p-4"
              >
                <span className="text-2xl">{benefit.icon}</span>
                <span className="text-sm text-foreground/80 font-medium">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* Signup Form */}
          <div className="reveal-scale delay-200">
            {submitted ? (
              <div className="glass-panel rounded-card p-10 text-center animate-glow-pulse">
                <div className="w-16 h-16 rounded-full bg-success/10 border border-success/20 flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5" className="w-8 h-8">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-3">
                  You&apos;re on the list! 🎉
                </h3>
                <p className="text-muted mb-2">
                  We&apos;ll reach out within 48 hours with your verification link.
                </p>
                <p className="text-xs font-mono-code text-muted">
                  Check your spam folder if you don&apos;t hear from us.
                </p>
              </div>
            ) : (
              <div className="glass-panel rounded-card p-8 md:p-10">
                {/* Role Toggle */}
                <div className="flex gap-2 p-1.5 bg-surface/50 rounded-xl mb-8 w-fit mx-auto">
                  {(['developer', 'client'] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRole(r)}
                      className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 capitalize ${
                        role === r
                          ? 'bg-accent text-primary shadow-lg'
                          : 'text-muted hover:text-foreground'
                      }`}
                    >
                      I&apos;m a {r}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={role === 'developer' ? 'your@email.com' : 'company@email.com'}
                    required
                    className="flex-1 px-5 py-3.5 rounded-btn bg-surface/60 border border-white/10 text-foreground placeholder-muted text-sm font-body focus:outline-none focus:border-accent/50 focus:bg-surface transition-all duration-200"
                  />
                  <button
                    type="submit"
                    className="btn-primary px-8 py-3.5 text-sm font-bold whitespace-nowrap flex items-center gap-2"
                  >
                    {role === 'developer' ? 'Claim Developer Spot' : 'Post a Project'}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </form>

                <p className="text-center text-xs text-muted mt-4 font-mono-code">
                  No credit card • Free for 6 months • Cancel anytime
                </p>

                {/* Social proof mini */}
                <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-white/5">
                  <div className="flex -space-x-2">
                    {[
                      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
                      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face',
                      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=40&h=40&fit=crop&crop=face',
                      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=40&h=40&fit=crop&crop=face',
                    ].map((src, i) => (
                      <div key={i} className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary">
                        <img src={src} alt="Developer avatar" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full bg-accent/10 border-2 border-primary flex items-center justify-center">
                      <span className="text-xs font-mono-code text-accent">+{(spotsLeft - 847 + 153).toLocaleString()}</span>
                    </div>
                  </div>
                  <span className="text-sm text-muted">
                    <span className="text-foreground font-semibold">153 developers</span> joined this week
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}