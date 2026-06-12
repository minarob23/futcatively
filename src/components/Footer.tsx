'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const footerLinks = {
  developers: [
    { label: 'Browse Developers', href: '/developers' },
    { label: 'How Verification Works', href: '/developer-tools' },
    { label: 'Apply to Join', href: '/register' },
    { label: 'Dev Tools & Arena', href: '/developer-tools' },
    { label: 'Pricing & Commission', href: '/pricing' },
  ],
  clients: [
    { label: 'Post a Project', href: '/post-project' },
    { label: 'Hire Developers', href: '/developers' },
    { label: 'How it Works', href: '/about' },
    { label: 'Enterprise Solutions', href: '/about' },
    { label: 'Code Quality Reports', href: '/developer-tools' },
  ],
  company: [
    { label: 'About Futcatively', href: '/about' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '#' },
    { label: 'Press & Media', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  support: [
    { label: 'Help Center', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'API Docs', href: '#' },
  ],
};

const socialLinks = [
  { label: 'Twitter/X', href: 'https://x.com', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { label: 'GitHub', href: 'https://github.com', icon: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
  { label: 'YouTube', href: 'https://youtube.com', icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer style={{ background: '#060c16' }} className="border-t border-white/5 mt-auto">
      {/* Newsletter Banner */}
      <div className="border-b border-white/5">
        <div className="max-w-container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-foreground text-lg mb-1">Stay ahead of the market</h3>
              <p className="text-muted text-sm">Get the latest projects, dev insights, and MENA tech news weekly.</p>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-2 text-success text-sm font-medium">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Subscribed! You&apos;re in.
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2 w-full md:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 md:w-64 bg-surface/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-accent/40 transition-colors"
                />
                <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-accent to-cyan-400 text-primary text-sm font-bold rounded-xl hover:opacity-90 transition-all whitespace-nowrap">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-container mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <AppLogo size={28} />
              <span className="font-display font-bold text-foreground">Futcatively</span>
            </div>
            <p className="text-muted text-xs leading-relaxed mb-5">
              The developer-first freelance platform built for the Arab world and beyond. Code quality verified, not just portfolio reviewed.
            </p>
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {['🔒 SOC 2', '⚡ 30s Payments', '🌍 47 Countries'].map(badge => (
                <span key={badge} className="px-2 py-1 bg-surface/60 border border-white/10 rounded-lg text-xs text-muted">{badge}</span>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'For Developers', links: footerLinks.developers },
            { title: 'For Clients', links: footerLinks.clients },
            { title: 'Company', links: footerLinks.company },
            { title: 'Support', links: footerLinks.support },
          ].map(section => (
            <div key={section.title}>
              <h4 className="text-foreground font-semibold text-sm mb-4">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-muted text-xs hover:text-foreground transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
            <span className="text-muted text-xs">© {new Date().getFullYear()} Futcatively. All rights reserved.</span>
            <span className="hidden md:block text-white/10">|</span>
            <span className="text-muted text-xs">🇸🇦 Riyadh · 🇦🇪 Dubai · 🇪🇬 Cairo · 🇲🇦 Casablanca</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {socialLinks.map(social => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-8 h-8 flex items-center justify-center rounded-xl border border-white/10 text-muted hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-200"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>

          {/* Language */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-surface/50 border border-white/10 rounded-xl text-xs text-muted">
              <span>🌐</span>
              <span>EN</span>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-surface/50 border border-white/10 rounded-xl text-xs text-muted">
              <span>💵</span>
              <span>USD</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}