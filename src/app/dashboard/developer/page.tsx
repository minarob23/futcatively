'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

const earningsData = [
  { month: 'Oct', earnings: 8200 },
  { month: 'Nov', earnings: 11400 },
  { month: 'Dec', earnings: 9800 },
  { month: 'Jan', earnings: 14200 },
  { month: 'Feb', earnings: 12600 },
  { month: 'Mar', earnings: 16800 },
  { month: 'Apr', earnings: 18200 },
];

const verificationColors: Record<string, string> = {
  Unverified: 'text-muted border-muted/30',
  Bronze: 'text-amber-600 border-amber-600/30 bg-amber-600/10',
  Silver: 'text-slate-300 border-slate-300/30 bg-slate-300/10',
  Gold: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
  Platinum: 'text-cyan-300 border-cyan-300/30 bg-cyan-300/10',
};

const navItems = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'portfolio', label: 'Portfolio', icon: '🎨' },
  { id: 'skills', label: 'Skills & Tools', icon: '🛠️' },
  { id: 'proposals', label: 'My Proposals', icon: '📝' },
  { id: 'projects', label: 'Active Projects', icon: '🚀' },
  { id: 'earnings', label: 'Earnings', icon: '💰' },
  { id: 'verification', label: 'Verification', icon: '🏆' },
];

export default function DeveloperDashboard() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'developer')) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
          <span className="text-muted text-sm">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  const totalEarningsThisMonth = 18200;
  const pendingProposals = user.proposals?.filter(p => p.status === 'pending').length || 0;

  return (
    <div className="min-h-screen bg-primary text-foreground flex">
      <div className="noise-overlay" aria-hidden="true" />

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-white/5 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}>
        {/* Logo */}
        <div className="p-6 border-b border-white/5">
          <Link href="/homepage" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-primary"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span className="font-display font-bold text-foreground">Futcatively</span>
          </Link>
        </div>

        {/* User Profile Mini */}
        <div className="p-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={user.avatar || 'https://img.rocket.new/generatedImages/rocket_gen_img_19fc6fd66-1763295153077.png'} alt={user.name} className="w-10 h-10 rounded-xl object-cover" />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success border-2 border-surface" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-foreground truncate">{user.name}</div>
              <div className={`text-xs px-1.5 py-0.5 rounded-full border inline-block mt-0.5 ${verificationColors[user.verificationLevel || 'Unverified']}`}>
                {user.verificationLevel || 'Unverified'}
              </div>
            </div>
          </div>
          {user.fqsScore !== undefined && (
            <div className="mt-3 p-2.5 bg-accent/5 rounded-xl border border-accent/10">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-muted">FQS Score</span>
                <span className="text-xs font-bold text-accent">{user.fqsScore}/100</span>
              </div>
              <div className="h-1.5 bg-surface rounded-full">
                <div className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full" style={{ width: `${user.fqsScore}%` }} />
              </div>
            </div>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 ${activeTab === item.id ? 'bg-accent/10 text-accent border border-accent/20' : 'text-muted hover:text-foreground hover:bg-white/5'}`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/5 space-y-2">
          <Link href="/developers" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-muted hover:text-foreground hover:bg-white/5 transition-all">
            <span>🔍</span> Browse Projects
          </Link>
          <button
            onClick={() => { logout(); toast.success('Logged out'); router.push('/homepage'); }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-400/5 transition-all"
          >
            <span>🚪</span> Log Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-primary/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted hover:text-foreground">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div>
              <h1 className="font-display font-bold text-foreground capitalize">{navItems.find(n => n.id === activeTab)?.label}</h1>
              <p className="text-muted text-xs">Welcome back, {user.name.split(' ')[0]}!</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/post-project" className="px-4 py-2 text-xs font-medium text-muted hover:text-foreground border border-white/10 hover:border-white/20 rounded-xl transition-all">
              Browse Projects
            </Link>
            <div className="relative">
              <button className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-muted hover:text-foreground transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              </button>
              {pendingProposals > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full text-primary text-[10px] font-bold flex items-center justify-center">{pendingProposals}</span>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'This Month', value: `$${totalEarningsThisMonth.toLocaleString()}`, sub: '+12% vs last month', icon: '💰', color: 'text-accent' },
                  { label: 'Total Earned', value: `$${(user.totalEarnings || 0).toLocaleString()}`, sub: 'All time', icon: '📈', color: 'text-success' },
                  { label: 'Completed', value: user.completedProjects || 0, sub: 'Projects', icon: '✅', color: 'text-purple-400' },
                  { label: 'FQS Score', value: `${user.fqsScore || 0}/100`, sub: user.verificationLevel || 'Unverified', icon: '⭐', color: 'text-yellow-400' },
                ].map((stat, i) => (
                  <div key={i} className="glass-panel rounded-2xl p-5">
                    <div className="text-2xl mb-3">{stat.icon}</div>
                    <div className={`font-display font-bold text-2xl ${stat.color} mb-0.5`}>{stat.value}</div>
                    <div className="text-foreground text-sm font-medium">{stat.label}</div>
                    <div className="text-muted text-xs mt-0.5">{stat.sub}</div>
                  </div>
                ))}
              </div>

              {/* Earnings Chart */}
              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display font-semibold text-foreground mb-5">Earnings Trend</h2>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={earningsData}>
                    <defs>
                      <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                    <Tooltip
                      contentStyle={{ background: '#1a1d2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#e2e8f0' }}
                      formatter={(v: number) => [`$${v.toLocaleString()}`, 'Earnings']}
                    />
                    <Area type="monotone" dataKey="earnings" stroke="#00D4FF" strokeWidth={2} fill="url(#earningsGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Active Projects & Proposals side by side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Active Projects */}
                <div className="glass-panel rounded-2xl p-6">
                  <h2 className="font-display font-semibold text-foreground mb-4">Active Projects</h2>
                  {user.activeProjects && user.activeProjects.length > 0 ? (
                    <div className="space-y-4">
                      {user.activeProjects.map(project => (
                        <div key={project.id} className="p-4 bg-surface/40 rounded-xl border border-white/5">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="text-sm font-medium text-foreground">{project.title}</div>
                              <div className="text-xs text-muted mt-0.5">Due: {project.deadline}</div>
                            </div>
                            <span className="text-accent font-bold text-sm">${project.earnings.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-2 bg-surface rounded-full">
                              <div className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full transition-all duration-500" style={{ width: `${project.progress}%` }} />
                            </div>
                            <span className="text-xs text-muted font-mono-code">{project.progress}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted">
                      <div className="text-3xl mb-2">🚀</div>
                      <p className="text-sm">No active projects yet</p>
                      <Link href="/developers" className="text-accent text-xs mt-2 block">Browse projects →</Link>
                    </div>
                  )}
                </div>

                {/* Recent Proposals */}
                <div className="glass-panel rounded-2xl p-6">
                  <h2 className="font-display font-semibold text-foreground mb-4">Recent Proposals</h2>
                  {user.proposals && user.proposals.length > 0 ? (
                    <div className="space-y-3">
                      {user.proposals.map((p, i) => (
                        <div key={i} className="p-3 bg-surface/40 rounded-xl border border-white/5">
                          <div className="flex items-center justify-between mb-1">
                            <div className="text-sm text-foreground font-medium truncate flex-1 mr-2">{p.projectTitle}</div>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.status === 'accepted' ? 'bg-success/10 text-success' : p.status === 'rejected' ? 'bg-red-400/10 text-red-400' : 'bg-yellow-400/10 text-yellow-400'}`}>
                              {p.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted">{p.date}</span>
                            <span className="text-accent text-xs font-bold">${p.bidAmount.toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted">
                      <div className="text-3xl mb-2">📝</div>
                      <p className="text-sm">No proposals submitted yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PORTFOLIO TAB */}
          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-semibold text-foreground text-xl">My Portfolio</h2>
                  <p className="text-muted text-sm">Showcase your best work to attract clients</p>
                </div>
                <button onClick={() => toast.success('Add project modal (Demo)')} className="btn-primary flex items-center gap-2">
                  <span>+</span> Add Project
                </button>
              </div>

              {user.portfolio && user.portfolio.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {user.portfolio.map((project, i) => (
                    <div key={i} className="glass-panel rounded-2xl p-6 group hover:border-accent/20 transition-all">
                      <div className="aspect-video bg-gradient-to-br from-accent/10 to-accent-2/10 rounded-xl mb-4 flex items-center justify-center">
                        <span className="text-4xl">🚀</span>
                      </div>
                      <h3 className="font-display font-semibold text-foreground mb-2">{project.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tech.map(tech => (
                          <span key={tech} className="px-2 py-1 bg-accent/5 text-accent border border-accent/10 rounded-lg text-xs font-mono-code">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <span className="text-accent font-bold">${project.value.toLocaleString()}</span>
                        <div className="flex gap-2">
                          <button onClick={() => toast.success('Edit project (Demo)')} className="px-3 py-1.5 text-xs text-muted hover:text-foreground border border-white/10 hover:border-white/20 rounded-lg transition-all">
                            Edit
                          </button>
                          <button onClick={() => toast.success('View details (Demo)')} className="px-3 py-1.5 text-xs bg-accent/10 text-accent border border-accent/20 rounded-lg hover:bg-accent/20 transition-all">
                            View
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass-panel rounded-2xl p-12 text-center">
                  <div className="text-4xl mb-4">🎨</div>
                  <p className="text-foreground font-medium mb-2">No portfolio projects yet</p>
                  <p className="text-muted text-sm mb-4">Add your best work to showcase your skills</p>
                  <button onClick={() => toast.success('Add project modal (Demo)')} className="btn-primary">
                    Add Your First Project
                  </button>
                </div>
              )}
            </div>
          )}

          {/* SKILLS & TOOLS TAB */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-semibold text-foreground text-xl">Skills & Tools</h2>
                  <p className="text-muted text-sm">Manage your technical expertise</p>
                </div>
                <button onClick={() => toast.success('Add skill modal (Demo)')} className="btn-primary flex items-center gap-2">
                  <span>+</span> Add Skill
                </button>
              </div>

              {/* Primary Skills */}
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span>⭐</span> Primary Skills
                </h3>
                <div className="flex flex-wrap gap-3">
                  {user.skills?.slice(0, 8).map(skill => (
                    <div key={skill} className="px-4 py-2.5 bg-accent/10 text-accent border border-accent/20 rounded-xl text-sm font-medium flex items-center gap-2 group">
                      {skill}
                      <button onClick={() => toast.success(`Removed ${skill} (Demo)`)} className="opacity-0 group-hover:opacity-100 text-accent/60 hover:text-accent transition-all">
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools & Technologies */}
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span>🛠️</span> Tools & Technologies
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { name: 'VS Code', icon: '💻', level: 'Expert' },
                    { name: 'Git', icon: '🔀', level: 'Expert' },
                    { name: 'Docker', icon: '🐳', level: 'Advanced' },
                    { name: 'Figma', icon: '🎨', level: 'Intermediate' },
                    { name: 'Postman', icon: '📮', level: 'Advanced' },
                    { name: 'Jira', icon: '📊', level: 'Advanced' },
                    { name: 'Slack', icon: '💬', level: 'Expert' },
                    { name: 'GitHub', icon: '🐙', level: 'Expert' },
                  ].map(tool => (
                    <div key={tool.name} className="p-4 bg-surface/40 rounded-xl border border-white/5 hover:border-accent/20 transition-all">
                      <div className="text-2xl mb-2">{tool.icon}</div>
                      <div className="text-sm font-medium text-foreground mb-1">{tool.name}</div>
                      <div className="text-xs text-muted">{tool.level}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span>🌍</span> Languages
                </h3>
                <div className="space-y-4">
                  {user.languages?.map(lang => (
                    <div key={lang} className="flex items-center justify-between">
                      <span className="text-foreground font-medium">{lang}</span>
                      <span className="text-accent text-sm">Native</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span>🏅</span> Certifications
                </h3>
                <div className="space-y-3">
                  {[
                    { name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', year: '2024' },
                    { name: 'React Advanced Patterns', issuer: 'Frontend Masters', year: '2023' },
                    { name: 'Node.js Certified Developer', issuer: 'OpenJS Foundation', year: '2023' },
                  ].map(cert => (
                    <div key={cert.name} className="p-4 bg-surface/40 rounded-xl border border-white/5">
                      <div className="font-medium text-foreground mb-1">{cert.name}</div>
                      <div className="text-sm text-muted">{cert.issuer} • {cert.year}</div>
                    </div>
                  ))}
                  <button onClick={() => toast.success('Add certification (Demo)')} className="w-full py-3 border border-dashed border-white/20 rounded-xl text-muted hover:text-foreground hover:border-accent/30 transition-all text-sm">
                    + Add Certification
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* VERIFICATION TAB */}
          {activeTab === 'verification' && (
            <div className="space-y-6">
              <div className="glass-panel rounded-2xl p-8 text-center border border-accent/20">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-lg font-bold mb-4 ${verificationColors[user.verificationLevel || 'Unverified']}`}>
                  🏆 {user.verificationLevel || 'Unverified'} Developer
                </div>
                <div className="text-5xl font-display font-extrabold text-accent mb-2">{user.fqsScore || 0}</div>
                <div className="text-muted text-sm mb-6">Futcatively Quality Score (FQS)</div>
                <div className="w-full max-w-md mx-auto h-3 bg-surface rounded-full mb-6">
                  <div className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full transition-all duration-1000" style={{ width: `${user.fqsScore || 0}%` }} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Code Quality Analysis', score: user.fqsScore ? Math.round(user.fqsScore * 0.35) : 0, maxContrib: 35, color: 'from-accent to-blue-500', desc: 'GitHub repos, test coverage, complexity' },
                  { label: 'DSA Proficiency', score: user.fqsScore ? Math.round(user.fqsScore * 0.25) : 0, maxContrib: 25, color: 'from-purple-400 to-accent-2', desc: 'Coding challenges completed' },
                  { label: 'System Design', score: user.fqsScore ? Math.round(user.fqsScore * 0.25) : 0, maxContrib: 25, color: 'from-amber-400 to-orange-500', desc: 'Architecture and design sessions' },
                  { label: 'Code Review Quality', score: user.fqsScore ? Math.round(user.fqsScore * 0.15) : 0, maxContrib: 15, color: 'from-success to-teal-400', desc: 'Code review exercises' },
                ].map(item => (
                  <div key={item.label} className="glass-panel rounded-2xl p-5">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                      <span className="text-accent font-bold text-sm">{item.score}/{item.maxContrib}</span>
                    </div>
                    <div className="h-2 bg-surface rounded-full mb-2">
                      <div className={`h-full bg-gradient-to-r ${item.color} rounded-full`} style={{ width: `${(item.score / item.maxContrib) * 100}%` }} />
                    </div>
                    <p className="text-xs text-muted">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="glass-panel rounded-2xl p-6 border border-accent/10">
                <h3 className="font-display font-semibold text-foreground mb-4">Improve Your Score</h3>
                <div className="space-y-3">
                  {[
                    { action: 'Solve 5 more coding challenges', points: '+12 pts', link: '/developer-tools' },
                    { action: 'Connect your GitHub account', points: '+25 pts', link: '/developer-tools' },
                    { action: 'Complete a system design assessment', points: '+18 pts', link: '/developer-tools' },
                  ].map(item => (
                    <Link key={item.action} href={item.link} className="flex items-center justify-between p-3 bg-surface/40 rounded-xl border border-white/5 hover:border-accent/20 transition-all group">
                      <span className="text-sm text-foreground group-hover:text-accent transition-colors">{item.action}</span>
                      <span className="text-accent font-bold text-sm">{item.points}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PROPOSALS TAB */}
          {activeTab === 'proposals' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-muted text-sm">{user.proposals?.length || 0} proposals submitted</p>
                <Link href="/post-project" className="px-4 py-2 text-xs bg-accent/10 text-accent border border-accent/20 rounded-xl hover:bg-accent/20 transition-colors">
                  Browse Projects →
                </Link>
              </div>
              {user.proposals && user.proposals.length > 0 ? (
                user.proposals.map((p, i) => (
                  <div key={i} className="glass-panel rounded-2xl p-5">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-medium text-foreground">{p.projectTitle}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${p.status === 'accepted' ? 'bg-success/10 text-success' : p.status === 'rejected' ? 'bg-red-400/10 text-red-400' : 'bg-yellow-400/10 text-yellow-400'}`}>
                        {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-muted">Submitted: {p.date}</span>
                      <span className="text-accent font-bold">Bid: ${p.bidAmount.toLocaleString()}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="glass-panel rounded-2xl p-12 text-center">
                  <div className="text-4xl mb-4">📝</div>
                  <p className="text-foreground font-medium">No proposals yet</p>
                  <p className="text-muted text-sm mt-1 mb-4">Browse open projects and submit your first proposal</p>
                  <Link href="/post-project" className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent/10 text-accent border border-accent/20 rounded-xl text-sm hover:bg-accent/20 transition-colors">
                    Browse Projects →
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              {user.activeProjects && user.activeProjects.length > 0 ? (
                user.activeProjects.map(project => (
                  <div key={project.id} className="glass-panel rounded-2xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-display font-semibold text-foreground mb-1">{project.title}</h3>
                        <p className="text-muted text-sm">Client: {project.client}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-accent font-bold text-lg">${project.earnings.toLocaleString()}</div>
                        <div className="text-muted text-xs">earned so far</div>
                      </div>
                    </div>
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted">Progress</span>
                        <span className="text-foreground font-medium">{project.progress}%</span>
                      </div>
                      <div className="h-2.5 bg-surface rounded-full">
                        <div className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full" style={{ width: `${project.progress}%` }} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <span className="text-xs text-muted">Deadline: {project.deadline}</span>
                      <button onClick={() => toast.success('Message sent! (Demo)')} className="px-4 py-1.5 bg-accent/10 text-accent text-xs border border-accent/20 rounded-lg hover:bg-accent/20 transition-colors">
                        Message Client
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="glass-panel rounded-2xl p-12 text-center">
                  <div className="text-4xl mb-4">🚀</div>
                  <p className="text-foreground font-medium">No active projects</p>
                  <p className="text-muted text-sm mt-1">Start by submitting proposals</p>
                </div>
              )}
            </div>
          )}

          {/* EARNINGS TAB */}
          {activeTab === 'earnings' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: 'Available Balance', value: '$4,820', icon: '💳', color: 'text-accent' },
                  { label: 'This Month', value: '$18,200', icon: '📈', color: 'text-success' },
                  { label: 'Total Earned', value: `$${(user.totalEarnings || 0).toLocaleString()}`, icon: '💰', color: 'text-purple-400' },
                ].map((s, i) => (
                  <div key={i} className="glass-panel rounded-2xl p-6">
                    <div className="text-2xl mb-3">{s.icon}</div>
                    <div className={`font-display font-bold text-2xl ${s.color}`}>{s.value}</div>
                    <div className="text-muted text-sm mt-1">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display font-semibold text-foreground mb-5">Earnings History</h2>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={earningsData}>
                    <defs>
                      <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                    <Tooltip contentStyle={{ background: '#1a1d2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#e2e8f0' }} formatter={(v: number) => [`$${v.toLocaleString()}`, 'Earnings']} />
                    <Area type="monotone" dataKey="earnings" stroke="#7C3AED" strokeWidth={2} fill="url(#grad2)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="glass-panel rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-semibold text-foreground">Withdraw Funds</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Bank Transfer', 'Wise', 'PayPal', 'Crypto (USDT)'].map(method => (
                    <button key={method} onClick={() => toast.success(`${method} withdrawal initiated! (Demo)`)} className="p-3 bg-surface/50 border border-white/10 rounded-xl text-sm text-muted hover:text-foreground hover:border-accent/30 transition-all text-center">
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
