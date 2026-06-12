'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import projectsData from '@/data/projects.json';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const budgetRanges = [
  { label: 'All Budgets', min: 0, max: Infinity },
  { label: 'Under $10K', min: 0, max: 10000 },
  { label: '$10K – $30K', min: 10000, max: 30000 },
  { label: '$30K – $70K', min: 30000, max: 70000 },
  { label: '$70K+', min: 70000, max: Infinity },
];

const projectTypes = ['All', 'Fixed Price', 'Milestone-based', 'Hourly'];
const verificationRequired = ['All', 'Bronze', 'Silver', 'Gold', 'Platinum'];

const verificationColors: Record<string, string> = {
  Bronze: 'text-amber-500 border-amber-500/40 bg-amber-500/10',
  Silver: 'text-slate-300 border-slate-300/40 bg-slate-300/10',
  Gold: 'text-yellow-400 border-yellow-400/40 bg-yellow-400/10',
  Platinum: 'text-cyan-300 border-cyan-300/40 bg-cyan-300/10',
};

const categoryIcons: Record<string, string> = {
  'Fixed Price': '💰',
  'Milestone-based': '🎯',
  'Hourly': '⏱️',
};

export default function ProjectsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [budgetIndex, setBudgetIndex] = useState(0);
  const [projectType, setProjectType] = useState('All');
  const [verification, setVerification] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [proposalProjectId, setProposalProjectId] = useState<string | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [visibleCards, setVisibleCards] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisibleCards(true), 100);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    const range = budgetRanges[budgetIndex];
    return projectsData.filter(p => {
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.description.toLowerCase().includes(search.toLowerCase())) return false;
      if (p.budget.max < range.min || p.budget.min > range.max) return false;
      if (projectType !== 'All' && p.type !== projectType) return false;
      if (verification !== 'All' && p.verificationRequired !== verification) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.posted).getTime() - new Date(a.posted).getTime();
      if (sortBy === 'budget-high') return b.budget.max - a.budget.max;
      if (sortBy === 'budget-low') return a.budget.min - b.budget.min;
      if (sortBy === 'proposals') return a.proposals - b.proposals;
      return 0;
    });
  }, [search, budgetIndex, projectType, verification, sortBy]);

  const submitProposal = () => {
    if (!user) { toast.error('Please login to submit proposals'); return; }
    if (!bidAmount || !coverLetter.trim()) { toast.error('Fill in bid amount and cover letter'); return; }
    toast.success('🚀 Proposal submitted successfully!');
    setProposalProjectId(null);
    setBidAmount('');
    setCoverLetter('');
  };

  const openCount = projectsData.filter(p => p.status === 'Open').length;

  return (
    <main className="min-h-screen bg-primary text-foreground overflow-x-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-16 px-4 md:px-6 overflow-hidden">
        {/* Animated BG */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-violet-500/7 rounded-full blur-[130px] animate-[pulse_5s_ease-in-out_infinite]" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/7 rounded-full blur-[110px] animate-[pulse_4s_ease-in-out_1.5s_infinite]" />
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" className="text-accent" />
          </svg>
          {/* Floating dots */}
          {[...Array(15)].map((_, i) => (
            <div key={i} className="absolute w-1 h-1 rounded-full bg-violet-400/30"
              style={{ left: `${8 + (i * 6.1) % 85}%`, top: `${5 + (i * 9) % 90}%`,
                animation: `float ${3 + i % 3}s ease-in-out ${i * 0.3}s infinite alternate` }} />
          ))}
        </div>

        <div className="max-w-container mx-auto relative">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-violet-400/25 text-violet-300 text-xs font-mono-code mb-6 animate-[fadeInUp_0.6s_ease-out_both]">
            <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)] animate-pulse" />
            <span className="text-violet-300 font-semibold">{openCount} Open Projects</span>
            <span className="text-muted">·</span>
            <span className="text-muted">Updated daily</span>
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-5 animate-[fadeInUp_0.7s_ease-out_0.1s_both] leading-tight">
            Find Your Next<br />
            <span className="relative inline-block">
              <span className="gradient-text-cyan">Project</span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 via-accent to-transparent rounded-full" />
            </span>
          </h1>

          <p className="text-muted text-xl max-w-2xl mb-8 animate-[fadeInUp_0.7s_ease-out_0.2s_both] leading-relaxed">
            Real projects from top MENA companies looking for verified Arab developers.
            Every project has a <span className="text-accent">verified client</span>.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 animate-[fadeInUp_0.7s_ease-out_0.3s_both]">
            {[
              { icon: '🟢', label: 'Open Now', value: openCount },
              { icon: '🏢', label: 'Top Clients', value: 47 },
              { icon: '💰', label: 'Avg Budget', value: '$24K' },
              { icon: '⚡', label: 'New Today', value: 12 },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3 glass-panel-subtle px-4 py-3 rounded-2xl border border-white/8">
                <span className="text-lg">{s.icon}</span>
                <div>
                  <div className="font-display font-bold text-lg text-foreground">{s.value}</div>
                  <div className="text-xs text-muted">{s.label}</div>
                </div>
              </div>
            ))}
            {user?.role === 'client' && (
              <Link
                href="/post-project"
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-cyan-400 text-primary font-bold rounded-2xl hover:opacity-90 hover:scale-105 transition-all text-sm shadow-[0_0_30px_rgba(0,212,255,0.25)]"
              >
                <span>+</span> Post Your Project
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── MAIN ─────────────────────────────────────────── */}
      <div className="pb-20 px-4 md:px-6 max-w-container mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="glass-panel rounded-2xl p-5 sticky top-28 space-y-5 border border-white/8">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-lg bg-violet-400/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
                  </svg>
                </div>
                <span className="font-display font-semibold text-foreground">Filters</span>
              </div>

              {/* Search */}
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full bg-surface/50 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-violet-400/50 focus:ring-1 focus:ring-violet-400/20 transition-all" />
              </div>

              {/* Budget */}
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-2 block">Budget Range</label>
                <div className="space-y-1">
                  {budgetRanges.map((r, i) => (
                    <button key={r.label} onClick={() => setBudgetIndex(i)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        budgetIndex === i
                          ? 'bg-violet-400/15 text-violet-300 border border-violet-400/25'
                          : 'text-muted hover:text-foreground hover:bg-white/5 border border-transparent'
                      }`}>
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Project Type */}
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-2 block">Project Type</label>
                <div className="space-y-1">
                  {projectTypes.map(t => (
                    <button key={t} onClick={() => setProjectType(t)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2 ${
                        projectType === t
                          ? 'bg-violet-400/15 text-violet-300 border border-violet-400/25'
                          : 'text-muted hover:text-foreground hover:bg-white/5 border border-transparent'
                      }`}>
                      {t !== 'All' && <span>{categoryIcons[t]}</span>}
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verification Level */}
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-2 block">Min. Verification</label>
                <div className="space-y-1">
                  {verificationRequired.map(v => (
                    <button key={v} onClick={() => setVerification(v)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        verification === v
                          ? 'bg-violet-400/15 text-violet-300 border border-violet-400/25'
                          : 'text-muted hover:text-foreground hover:bg-white/5 border border-transparent'
                      }`}>
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => { setSearch(''); setBudgetIndex(0); setProjectType('All'); setVerification('All'); }}
                className="w-full py-2.5 text-sm text-muted hover:text-foreground border border-white/10 rounded-xl transition-all hover:border-white/20 hover:bg-white/5">
                ↺ Reset Filters
              </button>
            </div>
          </aside>

          {/* Project List */}
          <div className="flex-1">
            {/* Sort + Count */}
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3 p-4 glass-panel-subtle rounded-2xl border border-white/8">
              <span className="text-sm font-medium">
                <span className="text-violet-300 font-bold">{filtered.length}</span>
                <span className="text-muted"> project{filtered.length !== 1 ? 's' : ''} found</span>
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted font-mono-code">Sort:</span>
                {[
                  { value: 'newest', label: '🕐 Newest' },
                  { value: 'budget-high', label: '💰 Highest' },
                  { value: 'budget-low', label: '💵 Lowest' },
                  { value: 'proposals', label: '📊 Fewest Bids' },
                ].map(opt => (
                  <button key={opt.value} onClick={() => setSortBy(opt.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      sortBy === opt.value
                        ? 'bg-violet-400/20 text-violet-300 border border-violet-400/40 shadow-[0_0_10px_rgba(167,139,250,0.12)]'
                        : 'text-muted hover:text-foreground border border-white/10 hover:border-white/20'
                    }`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Project Cards */}
            <div className="space-y-4">
              {filtered.map((project, idx) => (
                <div
                  key={project.id}
                  className="group relative glass-panel rounded-2xl p-6 border border-white/8 hover:border-violet-400/30 transition-all duration-400 hover:shadow-[0_0_40px_rgba(167,139,250,0.10)] hover:-translate-y-0.5 overflow-hidden"
                  style={{
                    opacity: visibleCards ? 1 : 0,
                    transform: visibleCards ? 'translateY(0)' : 'translateY(20px)',
                    transition: `opacity 0.4s ease ${idx * 0.06}s, transform 0.4s ease ${idx * 0.06}s, border-color 0.3s, box-shadow 0.3s`,
                  }}
                >
                  {/* Hover shimmer */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-accent/5 rounded-2xl" />
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
                  </div>

                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="px-2 py-0.5 bg-surface/80 border border-white/10 rounded-md text-xs text-muted font-mono-code">
                          {categoryIcons[project.type]} {project.type}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border flex-shrink-0 ${verificationColors[project.verificationRequired]}`}>
                          {project.verificationRequired}+ required
                        </span>
                      </div>
                      <h2 className="font-display font-semibold text-foreground text-lg group-hover:text-violet-300 transition-colors mt-1">
                        {project.title}
                      </h2>
                      <div className="flex items-center gap-2 text-xs text-muted mt-1">
                        <span>{project.client.verified ? '✅' : '⚠️'} {project.client.name}</span>
                        <span>·</span>
                        <span>📍 {project.client.location}</span>
                        <span>·</span>
                        <span>⭐ {project.client.rating}</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-display font-bold text-xl bg-gradient-to-r from-violet-300 to-accent bg-clip-text text-transparent">
                        ${project.budget.min.toLocaleString()} – ${project.budget.max.toLocaleString()}
                      </div>
                      <div className="text-muted text-xs mt-0.5">{project.type}</div>
                    </div>
                  </div>

                  <p className="text-muted text-sm mb-4 line-clamp-2 leading-relaxed">{project.description}</p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.skills.map(skill => (
                      <span key={skill} className="px-2.5 py-1 bg-surface/60 border border-white/10 rounded-lg text-xs text-foreground/80 group-hover:border-violet-400/20 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center gap-4 text-xs text-muted">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        {project.proposals} proposals
                      </span>
                      <span>⏳ {project.duration}</span>
                      <span>📅 {project.deadline}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-emerald-400/10 text-emerald-400 text-xs rounded-full border border-emerald-400/20 font-medium">
                        {project.status}
                      </span>
                      {user?.role === 'developer' && (
                        <button
                          onClick={() => setProposalProjectId(project.id)}
                          className="px-5 py-2 bg-gradient-to-r from-violet-500/20 to-accent/20 text-accent border border-accent/30 rounded-xl text-xs font-medium hover:from-violet-500/30 hover:to-accent/30 hover:shadow-[0_0_15px_rgba(0,212,255,0.15)] transition-all"
                        >
                          Apply Now →
                        </button>
                      )}
                      {!user && (
                        <Link href="/login" className="px-5 py-2 bg-accent/10 text-accent border border-accent/20 rounded-xl text-xs font-medium hover:bg-accent/20 transition-all">
                          Login to Apply →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {filtered.length === 0 && (
                <div className="text-center py-24 glass-panel rounded-2xl border border-white/8">
                  <div className="text-6xl mb-4 opacity-50">🔍</div>
                  <p className="text-lg font-display text-foreground">No projects match your filters</p>
                  <p className="text-muted text-sm mt-2">Try adjusting your search criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── PROPOSAL MODAL ────────────────────────────────── */}
      {proposalProjectId && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => setProposalProjectId(null)}>
          <div className="glass-panel rounded-2xl p-7 w-full max-w-md border border-accent/25 shadow-[0_0_60px_rgba(0,212,255,0.15)] animate-[fadeInUp_0.3s_ease-out_both]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-xl">🚀</div>
              <div>
                <h3 className="font-display font-bold text-foreground text-lg">Submit Proposal</h3>
                <p className="text-muted text-sm truncate max-w-[250px]">
                  {projectsData.find(p => p.id === proposalProjectId)?.title}
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-5">
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-2 block">Your Bid (USD)</label>
                <input type="number" value={bidAmount} onChange={e => setBidAmount(e.target.value)}
                  placeholder="e.g. 15000"
                  className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all" />
              </div>
              <div>
                <label className="text-xs font-mono-code text-muted uppercase tracking-wider mb-2 block">Cover Letter</label>
                <textarea value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
                  rows={4} placeholder="Introduce yourself and explain why you're the best fit..."
                  className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all resize-none" />
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setProposalProjectId(null)} className="flex-1 py-3 border border-white/10 rounded-xl text-sm text-muted hover:text-foreground hover:border-white/20 transition-all">
                Cancel
              </button>
              <button onClick={submitProposal} className="flex-1 py-3 bg-gradient-to-r from-accent to-cyan-400 text-primary font-bold rounded-xl text-sm hover:opacity-90 hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(0,212,255,0.25)]">
                Submit Proposal 🚀
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          from { transform: translateY(0px); opacity: 0.3; }
          to { transform: translateY(-8px); opacity: 0.6; }
        }
      `}</style>

      <Footer />
    </main>
  );
}
