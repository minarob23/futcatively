'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import challengesData from '@/data/challenges.json';
import developersData from '@/data/developers.json';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const difficultyColors: Record<string, string> = {
  Easy: 'text-success bg-success/10 border-success/20',
  Medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  Hard: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  Expert: 'text-red-400 bg-red-400/10 border-red-400/20',
};

const badgeColors: Record<string, string> = {
  Platinum: 'from-cyan-400 to-blue-500',
  Gold: 'from-yellow-400 to-amber-500',
  Silver: 'from-slate-300 to-slate-400',
  Bronze: 'from-amber-600 to-amber-700',
};

const fqsComponents = [
  { label: 'Code Quality Analysis', weight: 35, desc: 'Automated GitHub analysis: test coverage, complexity, documentation, commit quality', color: 'from-accent to-blue-500' },
  { label: 'DSA Proficiency', weight: 25, desc: 'Timed coding challenges: arrays, trees, graphs, dynamic programming', color: 'from-purple-400 to-accent-2' },
  { label: 'System Design', weight: 25, desc: 'Architecture sessions: scalability, databases, APIs, distributed systems', color: 'from-amber-400 to-orange-500' },
  { label: 'Code Review Quality', weight: 15, desc: 'Code review exercises: bugs, security, improvements, best practices', color: 'from-success to-teal-400' },
];

const badgeLevels = [
  { badge: 'Platinum', range: '90-100', perks: 'Top search placement, premium rates, featured profile', color: 'from-cyan-400 to-blue-500', emoji: '💎' },
  { badge: 'Gold', range: '75-89', perks: 'Priority matching, verified badge, higher visibility', color: 'from-yellow-400 to-amber-500', emoji: '🥇' },
  { badge: 'Silver', range: '60-74', perks: 'Verified status, standard placement', color: 'from-slate-300 to-slate-400', emoji: '🥈' },
  { badge: 'Bronze', range: '45-59', perks: 'Basic verification, entry-level projects', color: 'from-amber-600 to-amber-700', emoji: '🥉' },
];

export default function DeveloperToolsPage() {
  const { user, updateUser } = useAuth();
  const [githubUsername, setGithubUsername] = useState('');
  const [githubData, setGithubData] = useState<Record<string, unknown> | null>(null);
  const [githubLoading, setGithubLoading] = useState(false);
  const [diffFilter, setDiffFilter] = useState('All');
  const [activeSection, setActiveSection] = useState<'tools' | 'arena' | 'leaderboard'>('tools');

  const solvedChallenges = user?.solvedChallenges || [];

  const leaderboard = developersData
    .filter(d => d.fqsScore)
    .sort((a, b) => (b.fqsScore || 0) - (a.fqsScore || 0))
    .slice(0, 10);

  const filteredChallenges = diffFilter === 'All'
    ? challengesData
    : challengesData.filter(c => c.difficulty === diffFilter);

  const analyzeGitHub = async () => {
    if (!githubUsername.trim()) { toast.error('Enter a GitHub username'); return; }
    setGithubLoading(true);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${githubUsername}`),
        fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=10&sort=updated`),
      ]);
      const userData = await userRes.json();
      const reposData = await reposRes.json();

      if (userData.message === 'Not Found') { toast.error('GitHub user not found'); setGithubLoading(false); return; }

      const totalStars = Array.isArray(reposData) ? reposData.reduce((sum: number, r: Record<string, unknown>) => sum + (r.stargazers_count as number || 0), 0) : 0;
      const languages = Array.isArray(reposData) ? [...new Set(reposData.map((r: Record<string, unknown>) => r.language).filter(Boolean))] : [];
      const forkCount = Array.isArray(reposData) ? reposData.reduce((sum: number, r: Record<string, unknown>) => sum + (r.forks_count as number || 0), 0) : 0;
      const fqsEstimate = Math.min(100, Math.round(
        (userData.public_repos || 0) * 0.5 +
        (userData.followers || 0) * 0.1 +
        totalStars * 0.3 +
        forkCount * 0.5 +
        35
      ));

      setGithubData({ ...userData, totalStars, languages, forkCount, fqsEstimate, repos: reposData });
      if (user) updateUser({ githubUsername, fqsScore: Math.max(user.fqsScore || 0, Math.min(fqsEstimate, 100)) });
      toast.success(`✅ GitHub analysis complete for @${githubUsername}!`);
    } catch {
      toast.error('Failed to connect to GitHub API');
    } finally {
      setGithubLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-primary text-foreground">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />

      <div className="pt-28 pb-20 px-4 md:px-6 max-w-container mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel-subtle border border-accent/20 text-accent text-xs font-mono-code mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
            Developer Quality System
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
            Prove Your <span className="gradient-text-cyan">Skills</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl">
            Futcatively doesn&apos;t just take your word for it. Our multi-layer verification measures what truly matters.
            {user && <span className="text-accent"> Your FQS: <strong>{user.fqsScore || 0}/100</strong></span>}
          </p>
        </div>

        {/* Section Tabs */}
        <div className="flex gap-2 mb-8 border-b border-white/10 pb-4">
          {[
            { id: 'tools', label: '🔧 Quality Tools', desc: 'FQS & GitHub' },
            ...(user?.role === 'developer' ? [{ id: 'arena', label: '⚔️ Code Arena', desc: `${challengesData.length} challenges` }] : []),
            { id: 'leaderboard', label: '🏆 Leaderboard', desc: 'Top devs' },
          ].map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id as typeof activeSection)}
              className={`flex flex-col items-start px-5 py-3 rounded-xl transition-all text-sm ${activeSection === s.id ? 'bg-accent/10 text-accent border border-accent/20' : 'text-muted hover:text-foreground hover:bg-white/5 border border-transparent'}`}
            >
              <span className="font-medium">{s.label}</span>
              <span className={`text-xs mt-0.5 ${activeSection === s.id ? 'text-accent/70' : 'text-muted/60'}`}>{s.desc}</span>
            </button>
          ))}
        </div>

        {/* TOOLS SECTION */}
        {activeSection === 'tools' && (
          <div className="space-y-8">
            {/* FQS Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
                <h2 className="font-display text-xl font-semibold text-foreground mb-5">
                  Futcatively Quality Score (FQS)
                  {user?.fqsScore ? <span className="ml-3 text-accent">— Your Score: {user.fqsScore}/100</span> : ''}
                </h2>
                <div className="space-y-5">
                  {fqsComponents.map(item => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl glass-panel-subtle flex items-center justify-center">
                        <span className="font-display font-bold text-accent text-sm">{item.weight}%</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-foreground text-sm">{item.label}</span>
                        </div>
                        <div className="h-1.5 bg-surface rounded-full mb-2">
                          <div className={`h-full bg-gradient-to-r ${item.color} rounded-full`} style={{ width: `${item.weight * 2.86}%` }} />
                        </div>
                        <p className="text-muted text-xs">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Badge Levels */}
              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display text-xl font-semibold text-foreground mb-5">Verification Badges</h2>
                <div className="space-y-3">
                  {badgeLevels.map(b => (
                    <div key={b.badge} className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${user?.verificationLevel === b.badge ? 'border-accent/30 bg-accent/5' : 'border-white/5 hover:border-white/10'}`}>
                      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${b.color} flex items-center justify-center text-white text-base flex-shrink-0`}>
                        {b.emoji}
                      </div>
                      <div>
                        <div className="font-medium text-foreground text-sm">
                          {b.badge} <span className="text-muted font-normal text-xs">({b.range} FQS)</span>
                          {user?.verificationLevel === b.badge && <span className="ml-1 text-accent text-xs">← You</span>}
                        </div>
                        <div className="text-muted text-xs mt-0.5">{b.perks}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 text-xs text-muted">
                  Badges are renewed every 6 months to ensure quality stays current.
                </div>
              </div>
            </div>

            {/* GitHub Analysis */}
            <div className="glass-panel rounded-2xl p-6 border border-accent/10">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground mb-1">GitHub Auto-Analysis</h2>
                  <p className="text-muted text-sm">Connect your GitHub and we&apos;ll analyze your repositories in real-time to compute your FQS score automatically.</p>
                </div>
              </div>

              {/* GitHub Input */}
              <div className="flex gap-3 mb-5">
                <div className="flex-1 flex items-center gap-2 bg-surface/50 border border-white/10 rounded-xl px-4 py-2.5">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-muted flex-shrink-0"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                  <span className="text-muted text-sm">github.com/</span>
                  <input
                    type="text"
                    value={githubUsername}
                    onChange={e => setGithubUsername(e.target.value.trim())}
                    onKeyDown={e => e.key === 'Enter' && analyzeGitHub()}
                    placeholder="your-username"
                    className="flex-1 bg-transparent text-foreground text-sm focus:outline-none placeholder-muted"
                  />
                </div>
                <button
                  onClick={analyzeGitHub}
                  disabled={githubLoading}
                  className="flex items-center gap-2 px-5 py-2.5 bg-foreground text-primary font-bold rounded-xl hover:bg-foreground/90 transition-colors text-sm disabled:opacity-50 flex-shrink-0"
                >
                  {githubLoading ? <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> : <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>}
                  Analyze
                </button>
              </div>

              {/* GitHub Results */}
              {githubData && (
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-4 bg-surface/30 rounded-xl border border-white/5">
                  {[
                    { label: 'Public Repos', value: githubData.public_repos as number },
                    { label: 'Followers', value: githubData.followers as number },
                    { label: 'Total Stars', value: githubData.totalStars as number },
                    { label: 'Total Forks', value: githubData.forkCount as number },
                    { label: 'FQS Estimate', value: `${githubData.fqsEstimate}/100`, highlight: true },
                  ].map(stat => (
                    <div key={stat.label} className="text-center">
                      <div className={`font-display font-bold text-xl ${stat.highlight ? 'text-accent' : 'text-foreground'}`}>{stat.value}</div>
                      <div className="text-muted text-xs mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                  {Array.isArray(githubData.languages) && githubData.languages.length > 0 && (
                    <div className="col-span-2 md:col-span-5 flex flex-wrap gap-2 mt-2 pt-3 border-t border-white/5">
                      <span className="text-muted text-xs mr-1">Languages:</span>
                      {(githubData.languages as string[]).slice(0, 8).map(lang => (
                        <span key={lang} className="px-2 py-0.5 bg-accent/10 text-accent rounded-full text-xs">{lang}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-3">
                {['Test Coverage', 'Code Complexity', 'Documentation', 'Commit Quality', 'PR Reviews', 'Issue Resolution'].map(metric => (
                  <span key={metric} className="px-3 py-1 bg-surface/60 border border-white/10 rounded-full text-xs text-muted">{metric}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ARENA SECTION */}
        {activeSection === 'arena' && user?.role === 'developer' && (
          <div className="space-y-6">
            {/* Info Bar */}
            <div className="glass-panel rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="font-display font-semibold text-foreground mb-1">Code Challenge Arena</h2>
                <p className="text-muted text-sm">Solve real coding problems using Monaco Editor (the same editor as VS Code) with real-time code execution.</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="text-center px-4 py-2 bg-accent/5 rounded-xl border border-accent/10">
                  <div className="text-accent font-bold">{solvedChallenges.length}</div>
                  <div className="text-muted text-xs">Solved</div>
                </div>
                <div className="text-center px-4 py-2 bg-surface/60 rounded-xl border border-white/10">
                  <div className="text-foreground font-bold">{challengesData.length}</div>
                  <div className="text-muted text-xs">Total</div>
                </div>
              </div>
            </div>

            {/* Filter */}
            <div className="flex gap-2 flex-wrap">
              {['All', 'Easy', 'Medium', 'Hard', 'Expert'].map(d => (
                <button
                  key={d}
                  onClick={() => setDiffFilter(d)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${diffFilter === d ? difficultyColors[d] || 'bg-accent/10 text-accent border-accent/20' : 'text-muted border-white/10 hover:border-white/20'}`}
                >
                  {d}
                </button>
              ))}
            </div>

            {/* Challenge Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredChallenges.map(challenge => {
                const isSolved = solvedChallenges.includes(challenge.id);
                return (
                  <Link key={challenge.id} href={`/developer-tools/challenge/${challenge.id}`}>
                    <div className={`glass-panel rounded-2xl p-5 hover:border-accent/20 transition-all duration-300 cursor-pointer group h-full relative ${isSolved ? 'border-success/20' : ''}`}>
                      {isSolved && (
                        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-success/10 border border-success/30 flex items-center justify-center">
                          <span className="text-success text-xs">✓</span>
                        </div>
                      )}
                      <div className="flex items-start justify-between mb-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${difficultyColors[challenge.difficulty]}`}>
                          {challenge.difficulty}
                        </span>
                        <span className="text-accent font-mono-code text-sm font-bold">+{challenge.points} pts</span>
                      </div>
                      <h3 className="font-display font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">{challenge.title}</h3>
                      <p className="text-muted text-xs mb-3 line-clamp-2">{challenge.description.slice(0, 100)}...</p>
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <span className="text-xs text-muted bg-surface/60 px-2 py-0.5 rounded-md">{challenge.category}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted">{challenge.completions.toLocaleString()} solved</span>
                          <span className="text-xs text-muted">⏱ {challenge.timeLimit}min</span>
                        </div>
                      </div>
                      {challenge.tags && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {challenge.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-surface/40 border border-white/5 rounded text-muted">{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* LEADERBOARD SECTION */}
        {activeSection === 'leaderboard' && (
          <div className="space-y-6">
            <div className="glass-panel rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-white/5">
                <h2 className="font-display font-semibold text-foreground">Top Verified Developers — Global FQS Leaderboard</h2>
              </div>
              <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-white/5 text-xs text-muted font-mono-code uppercase tracking-wider">
                <div className="col-span-1">Rank</div>
                <div className="col-span-5">Developer</div>
                <div className="col-span-2">Badge</div>
                <div className="col-span-2">Specialization</div>
                <div className="col-span-2 text-right">FQS Score</div>
              </div>
              {leaderboard.map((entry, index) => {
                const rank = index + 1;
                const isCurrentUser = user?.name === entry.nameEn;
                return (
                  <Link key={entry.id} href={`/developers/${entry.id}`}>
                    <div className={`grid grid-cols-12 gap-4 px-6 py-4 border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors items-center ${isCurrentUser ? 'bg-accent/5' : ''}`}>
                      <div className="col-span-1">
                        <span className={`font-display font-bold text-lg ${rank === 1 ? 'text-yellow-400' : rank === 2 ? 'text-slate-300' : rank === 3 ? 'text-amber-600' : 'text-muted'}`}>
                          {rank <= 3 ? ['🥇', '🥈', '🥉'][rank - 1] : `#${rank}`}
                        </span>
                      </div>
                      <div className="col-span-5 flex items-center gap-3">
                        <img src={entry.avatar} alt={entry.nameEn} className="w-9 h-9 rounded-lg object-cover" />
                        <div>
                          <div className="font-medium text-foreground text-sm">{entry.nameEn}</div>
                          <div className="text-muted text-xs">{entry.nameAr} · {entry.location}</div>
                        </div>
                      </div>
                      <div className="col-span-2">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r ${badgeColors[entry.verificationLevel]} text-white`}>
                          {entry.verificationLevel}
                        </span>
                      </div>
                      <div className="col-span-2 text-sm text-muted">{entry.title.split(' ')[0]}</div>
                      <div className="col-span-2 text-right">
                        <span className="font-display font-bold text-accent">{entry.fqsScore}</span>
                        <div className="w-full h-1 bg-surface rounded-full mt-1">
                          <div className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full" style={{ width: `${entry.fqsScore}%` }} />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {user && (
              <div className="glass-panel rounded-2xl p-5 border border-accent/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={user.avatar || 'https://img.rocket.new/generatedImages/rocket_gen_img_19fc6fd66-1763295153077.png'} alt={user.name} className="w-10 h-10 rounded-xl object-cover" />
                    <div>
                      <div className="font-medium text-foreground">{user.name} (You)</div>
                      <div className="text-muted text-sm">Your current ranking</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-accent font-bold text-xl">{user.fqsScore || 0}/100</div>
                    <button onClick={() => setActiveSection('arena')} className="text-xs text-muted hover:text-accent mt-1 transition-colors">
                      Improve score →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}