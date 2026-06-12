'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import developersData from '@/data/developers.json';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const skillOptions = ['React', 'Node.js', 'Python', 'Go', 'TypeScript', 'Flutter', 'AWS', 'Docker', 'PostgreSQL', 'TensorFlow', 'Solidity', 'Java', 'Laravel', 'Vue.js'];
const verificationLevels = ['All', 'Bronze', 'Silver', 'Gold', 'Platinum'];
const availabilityOptions = ['All', 'Available', 'Part-time', 'Busy'];

const verificationColors: Record<string, string> = {
  Unverified: 'text-muted border-muted/30',
  Bronze: 'text-amber-500 border-amber-500/40 bg-amber-500/10',
  Silver: 'text-slate-300 border-slate-300/40 bg-slate-300/10',
  Gold: 'text-yellow-400 border-yellow-400/40 bg-yellow-400/10',
  Platinum: 'text-cyan-300 border-cyan-300/40 bg-cyan-300/10',
};

const availabilityDot: Record<string, string> = {
  Available: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]',
  'Part-time': 'bg-yellow-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]',
  Busy: 'bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.7)]',
};

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const end = value;
        const duration = 1200;
        const step = (end / duration) * 16;
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function DevelopersPage() {
  const { user, updateUser } = useAuth();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [maxRate, setMaxRate] = useState(150);
  const [selectedVerification, setSelectedVerification] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());

  const toggleSkill = (skill: string) =>
    setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);

  const toggleSave = (devId: string) => {
    if (!user) { toast.error('Please login to save developers'); return; }
    const saved = user.savedDevelopers || [];
    const updated = saved.includes(devId) ? saved.filter(id => id !== devId) : [...saved, devId];
    updateUser({ savedDevelopers: updated });
    toast.success(saved.includes(devId) ? 'Removed from saved' : '❤️ Developer saved!');
  };

  const filtered = useMemo(() => {
    return developersData
      .filter(dev => {
        if (searchQuery && !dev.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) && !dev.title.toLowerCase().includes(searchQuery.toLowerCase()) && !dev.location.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        if (selectedSkills.length > 0 && !selectedSkills.some(s => dev.skills.includes(s))) return false;
        if (dev.hourlyRate > maxRate) return false;
        if (selectedVerification !== 'All' && dev.verificationLevel !== selectedVerification) return false;
        if (selectedAvailability !== 'All' && dev.availability !== selectedAvailability) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'price-low') return a.hourlyRate - b.hourlyRate;
        if (sortBy === 'price-high') return b.hourlyRate - a.hourlyRate;
        if (sortBy === 'projects') return b.completedProjects - a.completedProjects;
        if (sortBy === 'fqs') return (b.fqsScore || 0) - (a.fqsScore || 0);
        return 0;
      });
  }, [searchQuery, selectedSkills, maxRate, selectedVerification, selectedAvailability, sortBy]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const ids = new Set(filtered.map(d => d.id));
      setVisibleCards(ids);
    }, 100);
    return () => clearTimeout(timer);
  }, [filtered]);

  const availableCount = developersData.filter(d => d.availability === 'Available').length;

  return (
    <main className="min-h-screen bg-primary text-foreground overflow-x-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-16 px-4 md:px-6 overflow-hidden">
        {/* Animated background orbs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-10 left-1/4 w-96 h-96 bg-accent/8 rounded-full blur-[120px] animate-[pulse_4s_ease-in-out_infinite]" />
          <div className="absolute top-20 right-1/4 w-80 h-80 bg-violet-500/8 rounded-full blur-[100px] animate-[pulse_5s_ease-in-out_1s_infinite]" />
          <div className="absolute -bottom-20 left-1/3 w-72 h-72 bg-cyan-500/6 rounded-full blur-[90px] animate-[pulse_6s_ease-in-out_2s_infinite]" />
          {/* Floating dots */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-accent/30"
              style={{
                left: `${5 + (i * 4.7) % 90}%`,
                top: `${10 + (i * 7.3) % 80}%`,
                animation: `float ${3 + (i % 4)}s ease-in-out ${(i * 0.4) % 3}s infinite alternate`,
              }}
            />
          ))}
        </div>

        <div className="max-w-container mx-auto relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-accent/25 text-accent text-xs font-mono-code mb-6 animate-[fadeInUp_0.6s_ease-out_both]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
            <span className="text-emerald-400 font-semibold">{availableCount} Available Now</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{developersData.length} Verified Developers</span>
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-5 animate-[fadeInUp_0.7s_ease-out_0.1s_both] leading-tight">
            Find Your Perfect<br />
            <span className="relative inline-block">
              <span className="gradient-text-cyan">Developer</span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-cyan-400 to-transparent rounded-full" />
            </span>
          </h1>

          <p className="text-muted text-xl max-w-2xl mb-8 animate-[fadeInUp_0.7s_ease-out_0.2s_both] leading-relaxed">
            Every developer passes real code quality verification — not just portfolio reviews.
            All data verified from <span className="text-accent">GitHub</span> and live coding challenges.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 animate-[fadeInUp_0.7s_ease-out_0.3s_both]">
            {[
              { label: 'Verified Devs', value: developersData.length, suffix: '+' },
              { label: 'Available Now', value: availableCount, suffix: '' },
              { label: 'Avg Rating', value: 4.8, suffix: '★' },
              { label: 'Projects Done', value: 2400, suffix: '+' },
            ].map(stat => (
              <div key={stat.label} className="glass-panel-subtle px-4 py-3 rounded-2xl border border-white/8">
                <div className="font-display font-bold text-2xl text-accent">
                  <AnimatedCounter value={typeof stat.value === 'number' ? Math.round(stat.value * 10) / 10 : stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs text-muted mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ─────────────────────────────────── */}
      <div className="pb-20 px-4 md:px-6 max-w-container mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar Filters */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="glass-panel rounded-2xl p-6 sticky top-28 space-y-6 border border-white/8">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-lg bg-accent/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
                  </svg>
                </div>
                <span className="font-display font-semibold text-foreground">Filters</span>
              </div>

              {/* Search */}
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-2 block">Search</label>
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Name, title, location..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full bg-surface/50 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all"
                  />
                </div>
              </div>

              {/* Skills */}
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-3 block">Skills</label>
                <div className="flex flex-wrap gap-2">
                  {skillOptions.map(skill => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 border ${
                        selectedSkills.includes(skill)
                          ? 'bg-accent/20 text-accent border-accent/50 shadow-[0_0_12px_rgba(0,212,255,0.15)]'
                          : 'bg-surface/30 text-muted border-white/10 hover:border-white/25 hover:text-foreground'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Rate */}
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-2 block">
                  Max Rate: <span className="text-accent font-bold">${maxRate}/hr</span>
                </label>
                <input type="range" min={25} max={150} value={maxRate} onChange={e => setMaxRate(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer" />
                <div className="flex justify-between text-xs text-muted mt-1"><span>$25</span><span>$150+</span></div>
              </div>

              {/* Verification */}
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-2 block">Verification</label>
                <div className="space-y-1">
                  {verificationLevels.map(level => (
                    <button key={level} onClick={() => setSelectedVerification(level)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                        selectedVerification === level
                          ? 'bg-accent/15 text-accent border border-accent/25'
                          : 'text-muted hover:text-foreground hover:bg-white/5 border border-transparent'
                      }`}>
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-2 block">Availability</label>
                <div className="space-y-1">
                  {availabilityOptions.map(opt => (
                    <button key={opt} onClick={() => setSelectedAvailability(opt)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center gap-2 ${
                        selectedAvailability === opt
                          ? 'bg-accent/15 text-accent border border-accent/25'
                          : 'text-muted hover:text-foreground hover:bg-white/5 border border-transparent'
                      }`}>
                      {opt !== 'All' && (
                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          opt === 'Available' ? 'bg-emerald-400' : opt === 'Part-time' ? 'bg-yellow-400' : 'bg-red-400'
                        }`} />
                      )}
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => { setSelectedSkills([]); setMaxRate(150); setSelectedVerification('All'); setSelectedAvailability('All'); setSearchQuery(''); }}
                className="w-full py-2.5 text-sm text-muted hover:text-foreground border border-white/10 rounded-xl transition-all hover:border-white/20 hover:bg-white/5"
              >
                ↺ Reset Filters
              </button>
            </div>
          </aside>

          {/* Main Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3 p-4 glass-panel-subtle rounded-2xl border border-white/8">
              <span className="text-sm font-medium text-foreground">
                <span className="text-accent font-bold">{filtered.length}</span>
                <span className="text-muted"> developer{filtered.length !== 1 ? 's' : ''} found</span>
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-muted font-mono-code">Sort by:</span>
                {[
                  { value: 'rating', label: '⭐ Top Rated' },
                  { value: 'fqs', label: '🏆 FQS' },
                  { value: 'price-low', label: '$ Low' },
                  { value: 'price-high', label: '$ High' },
                  { value: 'projects', label: '📁 Projects' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setSortBy(opt.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                      sortBy === opt.value
                        ? 'bg-accent/20 text-accent border border-accent/40 shadow-[0_0_10px_rgba(0,212,255,0.12)]'
                        : 'text-muted hover:text-foreground border border-white/10 hover:border-white/20'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filtered.map((dev, idx) => (
                <div
                  key={dev.id}
                  className="group relative"
                  style={{
                    opacity: visibleCards.has(dev.id) ? 1 : 0,
                    transform: visibleCards.has(dev.id) ? 'translateY(0)' : 'translateY(24px)',
                    transition: `opacity 0.4s ease ${idx * 0.05}s, transform 0.4s ease ${idx * 0.05}s`,
                  }}
                >
                  <Link href={`/developers/${dev.id}`} className="block h-full">
                    <div className="relative glass-panel rounded-2xl p-5 h-full border border-white/8 hover:border-accent/35 transition-all duration-400 hover:shadow-[0_0_40px_rgba(0,212,255,0.10)] hover:-translate-y-1.5 overflow-hidden cursor-pointer">

                      {/* Shimmer effect on hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-violet-500/5 rounded-2xl" />
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
                      </div>

                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="relative flex-shrink-0">
                          <div className="w-14 h-14 rounded-xl overflow-hidden ring-2 ring-white/10 group-hover:ring-accent/30 transition-all duration-300">
                            <img src={dev.avatar} alt={dev.avatarAlt} className="w-full h-full object-cover" />
                          </div>
                          <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-primary ${availabilityDot[dev.availability] || 'bg-gray-400'}`} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                            <h3 className="font-display font-semibold text-foreground text-base truncate group-hover:text-accent transition-colors duration-300">
                              {dev.nameEn}
                            </h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border flex-shrink-0 ${verificationColors[dev.verificationLevel]}`}>
                              {dev.verificationLevel}
                            </span>
                          </div>
                          <p className="text-muted text-sm truncate">{dev.title}</p>
                          <p className="text-muted/60 text-xs mt-0.5">📍 {dev.location}</p>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <div className="text-accent font-display font-bold text-xl">${dev.hourlyRate}</div>
                          <div className="text-muted text-xs">/hour</div>
                          {dev.fqsScore && (
                            <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 bg-yellow-400/10 border border-yellow-400/25 rounded-full text-[10px] font-mono-code text-yellow-400">
                              🏆 {dev.fqsScore}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {dev.skills.slice(0, 4).map((skill, si) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium border border-white/10 bg-surface/60 text-muted/80 group-hover:border-accent/20 transition-colors duration-300"
                            style={{ transitionDelay: `${si * 30}ms` }}
                          >
                            {skill}
                          </span>
                        ))}
                        {dev.skills.length > 4 && (
                          <span className="px-2.5 py-1 rounded-lg text-xs border border-white/10 bg-surface/60 text-muted/60">
                            +{dev.skills.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                        <div className="text-center">
                          <div className="text-foreground font-semibold text-sm">⭐ {dev.rating}</div>
                          <div className="text-muted text-xs">{dev.reviews} reviews</div>
                        </div>
                        <div className="text-center">
                          <div className="text-foreground font-semibold text-sm">{dev.completedProjects}</div>
                          <div className="text-muted text-xs">Projects</div>
                        </div>
                        <div className="text-center">
                          <div className="text-foreground font-semibold text-sm">{dev.responseTime}</div>
                          <div className="text-muted text-xs">Response</div>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Save Button */}
                  <button
                    onClick={(e) => { e.preventDefault(); toggleSave(dev.id); }}
                    className={`absolute bottom-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                      user?.savedDevelopers?.includes(dev.id)
                        ? 'bg-red-400/20 text-red-400 shadow-[0_0_12px_rgba(248,113,113,0.3)]'
                        : 'bg-surface/80 text-muted hover:text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-400/10'
                    }`}
                    title={user?.savedDevelopers?.includes(dev.id) ? 'Remove from saved' : 'Save developer'}
                  >
                    <svg className="w-4 h-4" fill={user?.savedDevelopers?.includes(dev.id) ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-24 glass-panel rounded-2xl border border-white/8">
                <div className="text-6xl mb-4 opacity-50">🔍</div>
                <p className="text-lg font-display text-foreground">No developers match your filters</p>
                <p className="text-sm text-muted mt-2">Try adjusting your search criteria</p>
                <button
                  onClick={() => { setSelectedSkills([]); setMaxRate(150); setSelectedVerification('All'); setSelectedAvailability('All'); setSearchQuery(''); }}
                  className="mt-5 px-6 py-2.5 text-sm text-accent border border-accent/25 rounded-xl hover:bg-accent/8 transition-all"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {filtered.length > 0 && (
              <div className="text-center mt-10">
                <p className="text-muted text-sm">
                  Showing <span className="text-foreground font-medium">{filtered.length}</span> of <span className="text-foreground font-medium">{developersData.length}</span> verified developers
                </p>
                <button
                  onClick={() => toast.success('Loading more developers...')}
                  className="mt-3 px-8 py-3 border border-white/10 rounded-xl text-sm text-muted hover:text-foreground hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 group"
                >
                  Load More Developers
                  <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity">↓</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          from { transform: translateY(0px); opacity: 0.3; }
          to { transform: translateY(-10px); opacity: 0.7; }
        }
      `}</style>

      <Footer />
    </main>
  );
}