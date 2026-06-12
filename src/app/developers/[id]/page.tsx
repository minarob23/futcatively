'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectsGrid from '@/components/ProjectsGrid';
import developersData from '@/data/developers.json';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const verificationColors: Record<string, string> = {
  Unverified: 'text-muted border-muted/30',
  Bronze: 'text-amber-600 border-amber-600/30 bg-amber-600/10',
  Silver: 'text-slate-300 border-slate-300/30 bg-slate-300/10',
  Gold: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
  Platinum: 'text-cyan-300 border-cyan-300/30 bg-cyan-300/10',
};

const langColors: Record<string, string> = {
  TypeScript: 'bg-blue-500', JavaScript: 'bg-yellow-400', Python: 'bg-green-500',
  Go: 'bg-cyan-400', Rust: 'bg-orange-500', Java: 'bg-red-500',
  'C++': 'bg-pink-500', 'C#': 'bg-purple-500', PHP: 'bg-indigo-400',
  Ruby: 'bg-red-400', Swift: 'bg-orange-400', Kotlin: 'bg-purple-400',
  Dart: 'bg-cyan-500', Solidity: 'bg-gray-400', HTML: 'bg-orange-600',
  CSS: 'bg-blue-400', Shell: 'bg-green-600', Vue: 'bg-emerald-500',
};

interface GitHubRepo {
  id: number; name: string; description: string | null; html_url: string;
  stargazers_count: number; forks_count: number; language: string | null;
  updated_at: string; topics: string[]; open_issues_count: number;
  watchers_count: number; homepage: string | null; fork: boolean;
}
interface GitHubUser {
  public_repos: number; followers: number; following: number;
  bio: string | null; location: string | null; public_gists: number;
  avatar_url: string; created_at: string;
}

// Company logo emoji based on company name keywords
function companyEmoji(company: string) {
  const c = company.toLowerCase();
  if (c.includes('bank') || c.includes('finance') || c.includes('pay') || c.includes('fawry')) return '🏦';
  if (c.includes('telecom') || c.includes('zain') || c.includes('vodafone') || c.includes('orange') || c.includes('etisalat')) return '📡';
  if (c.includes('google') || c.includes('microsoft') || c.includes('amazon') || c.includes('apple') || c.includes('ibm')) return '🏢';
  if (c.includes('security') || c.includes('cert')) return '🔐';
  if (c.includes('game') || c.includes('disney')) return '🎮';
  if (c.includes('airline') || c.includes('air')) return '✈️';
  if (c.includes('aramco') || c.includes('oil') || c.includes('ocp')) return '⚡';
  if (c.includes('ministry') || c.includes('government') || c.includes('sdaia') || c.includes('misk')) return '🏛️';
  if (c.includes('food') || c.includes('delivery') || c.includes('talabat')) return '🚀';
  return '🏢';
}

export default function DeveloperProfilePage() {
  const params = useParams();
  const { user, updateUser } = useAuth();
  const dev = developersData.find(d => d.id === params.id);

  const [githubUser, setGithubUser] = useState<GitHubUser | null>(null);
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([]);
  const [githubLoading, setGithubLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'github' | 'verification' | 'reviews'>('overview');
  const [proposalOpen, setProposalOpen] = useState(false);
  const [proposalMsg, setProposalMsg] = useState('');

  const isSaved = user?.savedDevelopers?.includes(dev?.id || '');

  // Fetch GitHub data on mount
  useEffect(() => {
    if (!dev?.githubUsername) return;
    setGithubLoading(true);
    Promise.all([
      fetch(`https://api.github.com/users/${dev.githubUsername}`).then(r => r.json()),
      fetch(`https://api.github.com/users/${dev.githubUsername}/repos?per_page=12&sort=stargazers`).then(r => r.json()),
    ])
      .then(([user, repos]) => {
        if (!user.message) setGithubUser(user);
        if (Array.isArray(repos)) setGithubRepos(repos.filter((r: GitHubRepo) => !r.fork).slice(0, 9));
      })
      .catch(() => {})
      .finally(() => setGithubLoading(false));
  }, [dev?.githubUsername]);

  if (!dev) {
    return (
      <main className="min-h-screen bg-primary text-foreground flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">👤</div>
          <h1 className="font-display text-xl text-foreground mb-2">Developer not found</h1>
          <Link href="/developers" className="text-accent text-sm">← Back to Developers</Link>
        </div>
      </main>
    );
  }

  const toggleSave = () => {
    if (!user) { toast.error('Please login to save developers'); return; }
    const saved = user.savedDevelopers || [];
    updateUser({ savedDevelopers: isSaved ? saved.filter(id => id !== dev.id) : [...saved, dev.id] });
    toast.success(isSaved ? 'Removed from saved' : '❤️ Developer saved!');
  };

  const sendProposal = () => {
    if (!user) { toast.error('Please login to send proposals'); return; }
    if (!proposalMsg.trim()) { toast.error('Write a message first'); return; }
    toast.success('📩 Proposal sent to ' + dev.nameEn + '!');
    setProposalOpen(false); setProposalMsg('');
  };

  const fqsBreakdown = dev.fqsBreakdown || { codeQuality: 0, dsa: 0, systemDesign: 0, codeReview: 0 };
  const totalStars = githubRepos.reduce((acc, r) => acc + r.stargazers_count, 0);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'projects', label: `Projects (${dev.portfolio?.length ?? 0})` },
    { id: 'github', label: `GitHub (${githubRepos.length || dev.githubRepos})` },
    { id: 'verification', label: 'FQS Score' },
    { id: 'reviews', label: 'Reviews' },
  ] as const;

  return (
    <main className="min-h-screen bg-primary text-foreground">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />

      <div className="pt-28 pb-20 px-4 md:px-6 max-w-container mx-auto">
        {/* Back */}
        <Link href="/developers" className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors text-sm mb-8 group">
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          All Developers
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── LEFT SIDEBAR ── */}
          <div className="lg:col-span-1 space-y-4">

            {/* Profile Card */}
            <div className="glass-panel rounded-2xl p-6 text-center">
              <div className="relative inline-block mb-4">
                <img src={dev.avatar} alt={dev.avatarAlt} className="w-24 h-24 rounded-2xl object-cover mx-auto" />
                <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-surface ${dev.availability === 'Available' ? 'bg-success' : dev.availability === 'Part-time' ? 'bg-yellow-400' : 'bg-red-400'}`} />
              </div>

              <h1 className="font-display font-bold text-xl text-foreground mb-0.5">{dev.nameEn}</h1>
              <p className="text-muted text-sm mb-0.5" dir="rtl">{dev.nameAr}</p>
              <p className="text-muted text-sm mb-3">{dev.title}</p>

              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${verificationColors[dev.verificationLevel]} mb-4`}>
                🏆 {dev.verificationLevel} Verified
              </span>

              {/* FQS */}
              <div className="p-4 bg-accent/5 rounded-xl border border-accent/10 mb-4">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-muted font-mono-code">FQS Score</span>
                  <span className="font-display font-bold text-accent text-lg">{dev.fqsScore}/100</span>
                </div>
                <div className="h-2 bg-surface rounded-full">
                  <div className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full transition-all" style={{ width: `${dev.fqsScore}%` }} />
                </div>
              </div>

              {/* Rate / Rating */}
              <div className="flex items-center justify-center gap-4 mb-5">
                <div className="text-center">
                  <div className="text-accent font-display font-bold text-2xl">${dev.hourlyRate}</div>
                  <div className="text-muted text-xs">per hour</div>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="text-center">
                  <div className="text-foreground font-bold">⭐ {dev.rating}</div>
                  <div className="text-muted text-xs">{dev.reviews} reviews</div>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-2">
                <button onClick={() => user ? setProposalOpen(true) : toast.error('Please login first')}
                  className="w-full py-3 bg-gradient-to-r from-accent to-cyan-400 text-primary font-bold rounded-xl hover:opacity-90 transition-all text-sm">
                  Send Proposal
                </button>
                <button onClick={() => toast.success('Chat opened! (Demo)')}
                  className="w-full py-3 border border-white/10 text-foreground rounded-xl hover:bg-white/5 transition-all text-sm">
                  💬 Message First
                </button>
                <button onClick={toggleSave}
                  className={`w-full py-2.5 border rounded-xl text-sm transition-all ${isSaved ? 'border-red-400/30 text-red-400 bg-red-400/5' : 'border-white/10 text-muted hover:text-foreground hover:border-white/20'}`}>
                  {isSaved ? '❤️ Saved' : '🤍 Save Developer'}
                </button>
              </div>
            </div>

            {/* Quick Info */}
            <div className="glass-panel rounded-2xl p-5">
              <h2 className="font-display font-semibold text-foreground text-sm mb-3">Details</h2>
              <div className="space-y-2.5">
                {[
                  { label: '📅 Member Since', value: dev.memberSince },
                  { label: '✅ Projects Done', value: dev.completedProjects },
                  { label: '⚡ Response', value: dev.responseTime },
                  { label: '📍 Location', value: dev.location },
                  { label: '🕐 Timezone', value: dev.timezone },
                  { label: '💬 Languages', value: dev.languages.join(', ') },
                  { label: '🎓 Education', value: dev.education },
                  { label: '🟢 Status', value: dev.availability },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-start gap-2">
                    <span className="text-muted text-xs flex-shrink-0">{item.label}</span>
                    <span className="text-foreground text-xs text-right">{String(item.value)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* GitHub Mini Card */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-foreground"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
                <span className="font-semibold text-foreground text-sm">GitHub</span>
                {githubLoading && <svg className="animate-spin w-3 h-3 text-accent ml-auto" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>}
              </div>
              <div className="grid grid-cols-3 gap-2 text-center mb-3">
                {[
                  { label: 'Repos', value: githubUser?.public_repos ?? dev.githubRepos },
                  { label: 'Followers', value: githubUser?.followers ?? '—' },
                  { label: 'Stars', value: totalStars || dev.githubStars },
                ].map(s => (
                  <div key={s.label} className="p-2 bg-surface/50 rounded-lg">
                    <div className="text-accent font-bold text-sm">{s.value}</div>
                    <div className="text-muted text-xs">{s.label}</div>
                  </div>
                ))}
              </div>
              <a href={`https://github.com/${dev.githubUsername}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-accent text-xs hover:text-accent/80 transition-colors">
                @{dev.githubUsername} →
              </a>
            </div>
          </div>

          {/* ── RIGHT CONTENT ── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="flex border-b border-white/10 gap-0.5 overflow-x-auto">
              {tabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${activeTab === tab.id ? 'text-accent border-b-2 border-accent -mb-px' : 'text-muted hover:text-foreground'}`}>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* ── OVERVIEW ── */}
            {activeTab === 'overview' && (
              <div className="space-y-5">
                <div className="glass-panel rounded-2xl p-6">
                  <h2 className="font-display font-semibold text-foreground mb-3">About</h2>
                  <p className="text-foreground/80 leading-relaxed text-sm mb-3">{dev.bio}</p>
                  <p className="text-muted leading-relaxed text-sm" dir="rtl">{dev.bioAr}</p>
                </div>

                <div className="glass-panel rounded-2xl p-6">
                  <h2 className="font-display font-semibold text-foreground mb-4">Technical Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {dev.skills.map(skill => (
                      <span key={skill} className="px-3 py-1.5 bg-surface/60 border border-white/10 rounded-xl text-sm text-foreground">{skill}</span>
                    ))}
                  </div>
                </div>

                {/* Work History — beautiful timeline */}
                {dev.workHistory && (
                  <div className="glass-panel rounded-2xl p-6">
                    <h2 className="font-display font-semibold text-foreground mb-5">Work History</h2>
                    <div className="relative space-y-0">
                      {dev.workHistory.map((job, i) => (
                        <div key={i} className="relative flex gap-4 pb-6 last:pb-0">
                          {/* Timeline line */}
                          {i < dev.workHistory!.length - 1 && (
                            <div className="absolute left-5 top-12 bottom-0 w-px bg-gradient-to-b from-accent/30 to-transparent" />
                          )}
                          {/* Icon */}
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 flex items-center justify-center text-lg z-10">
                            {companyEmoji(job.company)}
                          </div>
                          {/* Content */}
                          <div className="flex-1 pt-0.5">
                            <div className="flex items-start justify-between gap-2 flex-wrap">
                              <div>
                                <div className="font-semibold text-foreground text-sm">{job.role}</div>
                                <div className="text-accent text-xs font-medium mt-0.5">{job.company}</div>
                              </div>
                              <span className="text-xs text-muted bg-surface/60 border border-white/10 px-2.5 py-1 rounded-full flex-shrink-0">
                                📅 {job.years}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Featured Projects Preview */}
                {dev.portfolio && dev.portfolio.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-display font-semibold text-foreground">Featured Projects</h2>
                      <button
                        onClick={() => setActiveTab('projects')}
                        className="text-accent text-sm hover:text-accent/80 transition-colors flex items-center gap-1"
                      >
                        View All {dev.portfolio.length} →
                      </button>
                    </div>
                    <ProjectsGrid 
                      projects={dev.portfolio.slice(0, 3)}
                      title=""
                      description=""
                    />
                  </div>
                )}
              </div>
            )}

            {/* ── PROJECTS ── */}
            {activeTab === 'projects' && (
              <div>
                <ProjectsGrid 
                  projects={dev.portfolio || []}
                  title={`${dev.nameEn}'s Portfolio`}
                  description={`${dev.completedProjects} completed projects · Showing ${dev.portfolio?.length ?? 0} featured works with verified earnings`}
                />

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 mt-6">
                  {[
                    { label: 'Total Projects', value: dev.completedProjects, icon: '📁' },
                    { label: 'Total Earned', value: `$${(dev.totalEarnings / 1000).toFixed(0)}K`, icon: '💰' },
                    { label: 'Avg Rating', value: `⭐ ${dev.rating}`, icon: '🏆' },
                  ].map(s => (
                    <div key={s.label} className="glass-panel rounded-xl p-4 text-center">
                      <div className="text-2xl mb-1">{s.icon}</div>
                      <div className="font-display font-bold text-foreground text-lg">{s.value}</div>
                      <div className="text-muted text-xs">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── GITHUB ── */}
            {activeTab === 'github' && (
              <div className="space-y-5">
                {/* GitHub User Banner */}
                <div className="glass-panel rounded-2xl p-5 flex items-center gap-4 border border-white/5">
                  {githubUser?.avatar_url ? (
                    <img src={githubUser.avatar_url} alt="GitHub" className="w-14 h-14 rounded-xl object-cover" />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-surface/60 flex items-center justify-center text-2xl">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-muted"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="font-display font-semibold text-foreground">@{dev.githubUsername}</div>
                    {githubUser?.bio && <p className="text-muted text-xs mt-0.5 line-clamp-1">{githubUser.bio}</p>}
                    {githubUser?.location && <p className="text-muted text-xs mt-0.5">📍 {githubUser.location}</p>}
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center flex-shrink-0">
                    {[
                      { label: 'Repos', value: githubUser?.public_repos ?? dev.githubRepos },
                      { label: 'Followers', value: githubUser?.followers ?? '—' },
                      { label: 'Stars ⭐', value: totalStars || dev.githubStars },
                    ].map(s => (
                      <div key={s.label}>
                        <div className="font-bold text-accent text-base">{s.value}</div>
                        <div className="text-muted text-xs">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Repos Grid */}
                {githubLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="glass-panel rounded-xl p-4 animate-pulse">
                        <div className="h-4 bg-surface/80 rounded w-3/4 mb-2" />
                        <div className="h-3 bg-surface/60 rounded w-full mb-3" />
                        <div className="h-3 bg-surface/60 rounded w-1/2" />
                      </div>
                    ))}
                  </div>
                ) : githubRepos.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {githubRepos.map(repo => (
                      <a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer"
                        className="group block glass-panel rounded-xl p-4 hover:border-accent/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(0,212,255,0.07)]">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 text-muted flex-shrink-0"><path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z" /></svg>
                            <span className="font-mono-code text-xs text-accent group-hover:text-accent/80 truncate font-medium">{repo.name}</span>
                          </div>
                          <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 text-muted opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"><path d="M3.75 2h3.5a.75.75 0 010 1.5h-3.5a.25.25 0 00-.25.25v8.5c0 .138.112.25.25.25h8.5a.25.25 0 00.25-.25v-3.5a.75.75 0 011.5 0v3.5A1.75 1.75 0 0112.25 14h-8.5A1.75 1.75 0 012 12.25v-8.5C2 2.784 2.784 2 3.75 2zm6.854-1h4.146a.25.25 0 01.25.25v4.146a.25.25 0 01-.427.177L13.03 4.03 9.28 7.78a.75.75 0 01-1.06-1.06l3.75-3.75-1.543-1.543A.25.25 0 0110.604 1z" /></svg>
                        </div>

                        {repo.description && (
                          <p className="text-muted text-xs leading-relaxed line-clamp-2 mb-3">{repo.description}</p>
                        )}

                        {/* Repo stats */}
                        <div className="flex items-center gap-3 text-xs text-muted">
                          {repo.language && (
                            <span className="flex items-center gap-1">
                              <span className={`w-2 h-2 rounded-full ${langColors[repo.language] || 'bg-gray-400'}`} />
                              {repo.language}
                            </span>
                          )}
                          {repo.stargazers_count > 0 && (
                            <span className="flex items-center gap-1">
                              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 text-yellow-400"><path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" /></svg>
                              {repo.stargazers_count.toLocaleString()}
                            </span>
                          )}
                          {repo.forks_count > 0 && (
                            <span className="flex items-center gap-1">
                              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" /></svg>
                              {repo.forks_count}
                            </span>
                          )}
                          {repo.homepage && (
                            <span className="flex items-center gap-1 text-accent truncate">
                              🔗 Live
                            </span>
                          )}
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  /* Fallback static cards using JSON data */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {dev.portfolio?.map((project, i) => (
                      <div key={i} className="glass-panel rounded-xl p-4 border border-white/5">
                        <div className="font-mono-code text-xs text-accent font-medium mb-1.5">
                          📁 {project.title.split(' ').slice(0, 3).join('-').toLowerCase().replace(/\s/g, '-')}
                        </div>
                        <p className="text-muted text-xs mb-3 line-clamp-2">{project.title}</p>
                        <div className="flex items-center gap-2">
                          {project.tech.slice(0, 2).map(t => (
                            <span key={t} className="flex items-center gap-1 text-xs text-muted">
                              <span className={`w-2 h-2 rounded-full ${langColors[t] || 'bg-accent/50'}`} />
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="text-center">
                  <a href={`https://github.com/${dev.githubUsername}`} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/10 rounded-xl text-sm text-muted hover:text-foreground hover:border-white/20 transition-all">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
                    View full profile on GitHub
                  </a>
                </div>
              </div>
            )}

            {/* ── VERIFICATION ── */}
            {activeTab === 'verification' && (
              <div className="space-y-5">
                <div className="glass-panel rounded-2xl p-6 text-center border border-accent/20">
                  <div className="text-6xl font-display font-extrabold text-accent mb-2">{dev.fqsScore}</div>
                  <div className="text-muted text-sm mb-1">out of 100 points</div>
                  <div className="text-xs text-muted mb-4">Futcatively Quality Score</div>
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium ${verificationColors[dev.verificationLevel]}`}>
                    🏆 {dev.verificationLevel} Level
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Code Quality', score: fqsBreakdown.codeQuality, max: 35, color: 'from-accent to-blue-500', desc: 'GitHub analysis, test coverage, complexity' },
                    { label: 'DSA Proficiency', score: fqsBreakdown.dsa, max: 25, color: 'from-purple-400 to-accent-2', desc: 'Timed algorithm challenges' },
                    { label: 'System Design', score: fqsBreakdown.systemDesign, max: 25, color: 'from-amber-400 to-orange-500', desc: 'Architecture & scalability sessions' },
                    { label: 'Code Review', score: fqsBreakdown.codeReview, max: 15, color: 'from-success to-teal-400', desc: 'Review quality & accuracy' },
                  ].map(item => (
                    <div key={item.label} className="glass-panel rounded-2xl p-5">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-foreground font-medium">{item.label}</span>
                        <span className="text-accent font-bold text-sm">{item.score}<span className="text-muted font-normal">/{item.max}</span></span>
                      </div>
                      <div className="h-2 bg-surface rounded-full mb-2 overflow-hidden">
                        <div className={`h-full bg-gradient-to-r ${item.color} rounded-full`} style={{ width: `${Math.min((item.score / item.max) * 100, 100)}%` }} />
                      </div>
                      <p className="text-muted text-xs">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── REVIEWS ── */}
            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <div className="glass-panel rounded-2xl p-5 flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-5xl font-display font-bold text-foreground">{dev.rating}</div>
                    <div className="text-yellow-400 text-sm mt-1">{'⭐'.repeat(Math.floor(dev.rating))}</div>
                    <div className="text-muted text-xs mt-1">{dev.reviews} reviews</div>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5,4,3,2,1].map(stars => {
                      const pct = stars === 5 ? 78 : stars === 4 ? 16 : stars === 3 ? 4 : stars === 2 ? 1 : 1;
                      return (
                        <div key={stars} className="flex items-center gap-2">
                          <span className="text-xs text-muted w-4">{stars}</span>
                          <div className="flex-1 h-1.5 bg-surface rounded-full">
                            <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs text-muted w-6">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {[
                  { client: 'Mohammed Al-Rashid', company: 'Noon.com', avatar: '🧑', rating: 5, review: 'Outstanding work! Delivered ahead of schedule with exceptional code quality. Will definitely hire again for our next project.', date: '2026-03-15', project: 'E-commerce Platform' },
                  { client: 'Jennifer Walsh', company: 'TechScale Inc.', avatar: '👩', rating: 5, review: 'One of the best developers I\'ve worked with. Clear communication, clean code, and delivered exactly what was promised.', date: '2026-02-20', project: 'SaaS Dashboard' },
                  { client: 'Khalid Al-Mansoor', company: 'Saudi Aramco Digital', avatar: '🧔', rating: 4, review: 'Very professional and technically strong. Took extra time on the API integration but the final result was polished.', date: '2026-01-10', project: 'Analytics Pipeline' },
                ].map((review, i) => (
                  <div key={i} className="glass-panel rounded-2xl p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-surface/60 flex items-center justify-center text-xl flex-shrink-0">
                        {review.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div>
                            <div className="font-medium text-foreground text-sm">{review.client}</div>
                            <div className="text-muted text-xs">{review.company} · {review.project}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-yellow-400 text-xs">{'⭐'.repeat(review.rating)}</div>
                            <div className="text-muted text-xs">{review.date}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-foreground/70 text-sm leading-relaxed">&ldquo;{review.review}&rdquo;</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Proposal Modal */}
      {proposalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel rounded-2xl p-6 w-full max-w-md border border-accent/20">
            <div className="flex items-center gap-3 mb-4">
              <img src={dev.avatar} alt="" className="w-10 h-10 rounded-xl object-cover" />
              <div>
                <h3 className="font-display font-bold text-foreground">Send Proposal</h3>
                <p className="text-muted text-xs">to {dev.nameEn} · ${dev.hourlyRate}/hr</p>
              </div>
            </div>
            <textarea value={proposalMsg} onChange={e => setProposalMsg(e.target.value)} rows={5}
              placeholder="Hi! I'm looking for a developer to build..."
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:border-accent/40 transition-colors resize-none mb-4" />
            <div className="flex gap-3">
              <button onClick={() => setProposalOpen(false)} className="flex-1 py-3 border border-white/10 rounded-xl text-sm text-muted hover:text-foreground transition-colors">Cancel</button>
              <button onClick={sendProposal} className="flex-1 py-3 bg-gradient-to-r from-accent to-cyan-400 text-primary font-bold rounded-xl text-sm hover:opacity-90 transition-all">Send Proposal 📩</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}