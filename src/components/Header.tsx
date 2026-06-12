'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';

const getNavLinks = (userRole?: string) => [
  { label: 'Browse Developers', href: '/developers' },
  { label: 'Browse Companies', href: '/companies' },
  { label: 'Browse Projects', href: '/projects' },
  ...(userRole === 'developer' ? [{ label: 'Dev Tools', href: '/developer-tools' }] : []),
  { label: 'Community', href: '/community' },
  { label: 'About', href: '/about' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; avatar?: string; role: string } | null>(null);

  const navLinks = getNavLinks(user?.role);

  // Close dropdown when route changes
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (dropdownOpen && !target.closest('.dropdown-container')) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const readUser = () => {
      try {
        const s = localStorage.getItem('futcatively_user');
        setUser(s ? JSON.parse(s) : null);
      } catch {}
    };
    readUser();
    window.addEventListener('storage', readUser);
    const interval = setInterval(readUser, 1500);
    return () => { window.removeEventListener('storage', readUser); clearInterval(interval); };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('futcatively_user');
    setUser(null);
    setDropdownOpen(false);
    window.location.href = '/homepage';
  };

  return (
    <>
      <div className="gradient-blur">
        <div /><div /><div /><div /><div />
      </div>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-6">
        <nav className={`max-w-container mx-auto flex items-center justify-between px-4 py-2.5 rounded-2xl transition-all duration-500 ${scrolled ? 'glass-panel shadow-[0_8px_32px_rgba(0,0,0,0.4)]' : 'bg-transparent border border-transparent'}`}>

          {/* Logo */}
          <Link href="/homepage" className="flex items-center gap-2.5 group">
            <div className="relative">
              <AppLogo size={32} />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-success animate-pulse-glow" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-foreground group-hover:text-accent transition-colors duration-200">
              Futcatively
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 glass-panel-subtle px-2 py-1.5 rounded-full">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className="relative px-4 py-1.5 text-sm font-medium text-muted hover:text-foreground transition-colors duration-200 rounded-full hover:bg-white/5 group">
                {link.label}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel-subtle text-xs font-mono-code text-muted hover:text-accent transition-colors duration-200">
              <span className={`w-1.5 h-1.5 rounded-full ${lang === 'en' ? 'bg-accent' : 'bg-muted'}`} />
              {lang === 'en' ? 'EN' : 'عر'}
            </button>

            {/* ——— AUTH STATE ——— */}
            {user ? (
              <div className="relative dropdown-container">
                <button onClick={() => setDropdownOpen(o => !o)}
                  className="flex items-center gap-2 px-2 py-1.5 glass-panel-subtle rounded-xl hover:border-accent/30 transition-all">
                  <img
                    src={user.avatar || 'https://img.rocket.new/generatedImages/rocket_gen_img_19fc6fd66-1763295153077.png'}
                    alt={user.name}
                    className="w-7 h-7 rounded-lg object-cover"
                  />
                  <span className="text-sm font-medium text-foreground hidden sm:block max-w-[90px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                  <svg className={`w-3 h-3 text-muted transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 glass-panel rounded-xl border border-white/10 overflow-hidden shadow-2xl z-[100]">
                    <div className="px-4 py-3 border-b border-white/5">
                      <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
                      <p className="text-xs text-accent capitalize">{user.role}</p>
                    </div>
                    <div className="py-1.5">
                      <Link href={`/dashboard/${user.role}`}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground/80 hover:text-accent hover:bg-accent/5 transition-all">
                        <span>📊</span> Dashboard
                      </Link>
                      {user.role === 'developer' && (
                        <Link href="/developer-tools"
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground/80 hover:text-accent hover:bg-accent/5 transition-all">
                          <span>🏆</span> My FQS Score
                        </Link>
                      )}
                      {user.role === 'client' && (
                        <Link href="/post-project"
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground/80 hover:text-accent hover:bg-accent/5 transition-all">
                          <span>➕</span> Post Project
                        </Link>
                      )}
                      <Link href="/developers"
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground/80 hover:text-accent hover:bg-accent/5 transition-all">
                        <span>🔍</span> Browse {user.role === 'client' ? 'Developers' : 'Projects'}
                      </Link>
                      <Link href="/community"
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground/80 hover:text-accent hover:bg-accent/5 transition-all">
                        <span>💬</span> Community
                      </Link>
                    </div>
                    <div className="border-t border-white/5 py-1.5">
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/5 transition-all">
                        <span>🚪</span> Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login" className="hidden sm:block btn-secondary px-4 py-2 text-sm font-semibold">Log in</Link>
                <Link href="/register" className="btn-primary px-4 py-2 text-sm font-bold">Get Started</Link>
              </>
            )}

            {/* Mobile Toggle */}
            <button className="md:hidden w-9 h-9 flex flex-col items-end justify-center gap-1.5"
              onClick={() => setMobileOpen(o => !o)} aria-label="Toggle menu">
              <span className={`h-0.5 bg-foreground rounded-full transition-all duration-300 ${mobileOpen ? 'w-5 rotate-45 translate-y-2' : 'w-5'}`} />
              <span className={`h-0.5 bg-foreground rounded-full transition-all duration-300 ${mobileOpen ? 'w-0 opacity-0' : 'w-3.5'}`} />
              <span className={`h-0.5 bg-foreground rounded-full transition-all duration-300 ${mobileOpen ? 'w-5 -rotate-45 -translate-y-2' : 'w-4'}`} />
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-2 glass-panel rounded-2xl p-5 mobile-menu-enter">
            <div className="flex flex-col gap-1 mb-4">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-base font-medium text-foreground/80 hover:text-accent hover:bg-white/5 rounded-xl transition-all">
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="border-t border-white/5 pt-4 flex flex-col gap-2">
              {user ? (
                <>
                  <div className="flex items-center gap-3 px-4 py-2 mb-2">
                    <img src={user.avatar || 'https://img.rocket.new/generatedImages/rocket_gen_img_19fc6fd66-1763295153077.png'} alt="" className="w-8 h-8 rounded-lg object-cover" />
                    <div>
                      <div className="text-sm font-medium text-foreground">{user.name}</div>
                      <div className="text-xs text-accent capitalize">{user.role}</div>
                    </div>
                  </div>
                  <Link href={`/dashboard/${user.role}`} onClick={() => setMobileOpen(false)} className="btn-secondary w-full py-3 text-center text-sm font-semibold">📊 Dashboard</Link>
                  <button onClick={handleLogout} className="w-full py-3 text-center text-sm text-red-400 border border-red-400/20 rounded-xl hover:bg-red-400/5 transition-all">🚪 Log Out</button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-secondary w-full py-3 text-center text-sm font-semibold">Log in</Link>
                  <Link href="/register" onClick={() => setMobileOpen(false)} className="btn-primary w-full py-3 text-center text-sm font-bold">Get Started Free</Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}