'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import projectsData from '@/data/projects.json';
import developersData from '@/data/developers.json';

const navItems = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'projects', label: 'My Projects', icon: '📋' },
  { id: 'contracts', label: 'Active Contracts', icon: '🤝' },
  { id: 'saved', label: 'Saved Developers', icon: '❤️' },
  { id: 'payments', label: 'Payments', icon: '💳' },
];

export default function ClientDashboard() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'client')) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <svg className="animate-spin w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
      </div>
    );
  }

  const myPostedProjects = projectsData.filter(p => user.postedProjects?.includes(p.id));
  const savedDevs = developersData.filter(d => user.savedDevelopers?.includes(d.id));
  const totalSpent = user.activeProjects?.reduce((sum, p) => sum + p.earnings, 0) || 0;

  return (
    <div className="min-h-screen bg-primary text-foreground flex">
      <div className="noise-overlay" aria-hidden="true" />

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-white/5 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}>
        <div className="p-6 border-b border-white/5">
          <Link href="/homepage" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-primary"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span className="font-display font-bold text-foreground">Futcatively</span>
          </Link>
        </div>

        <div className="p-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <img src={user.avatar || 'https://img.rocket.new/generatedImages/rocket_gen_img_1bccea856-1772116605176.png'} alt={user.name} className="w-10 h-10 rounded-xl object-cover" />
            <div>
              <div className="text-sm font-semibold text-foreground">{user.name}</div>
              <div className="text-xs text-purple-400">Client Account</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 ${activeTab === item.id ? 'bg-accent-2/10 text-purple-300 border border-accent-2/20' : 'text-muted hover:text-foreground hover:bg-white/5'}`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-2">
          <Link href="/post-project" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-accent hover:bg-accent/5 transition-all border border-accent/20">
            <span>➕</span> Post New Project
          </Link>
          <Link href="/developers" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-muted hover:text-foreground hover:bg-white/5 transition-all">
            <span>👨‍💻</span> Browse Developers
          </Link>
          <button
            onClick={() => { logout(); toast.success('Logged out'); router.push('/homepage'); }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-400/5 transition-all"
          >
            <span>🚪</span> Log Out
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 z-30 bg-primary/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div>
              <h1 className="font-display font-bold text-foreground">{navItems.find(n => n.id === activeTab)?.label}</h1>
              <p className="text-muted text-xs">Welcome back, {user.name.split(' ')[0]}!</p>
            </div>
          </div>
          <Link href="/post-project" className="px-4 py-2 bg-gradient-to-r from-accent-2 to-purple-400 text-white text-xs font-bold rounded-xl hover:opacity-90 transition-all">
            + Post Project
          </Link>
        </header>

        <main className="flex-1 p-6 overflow-auto">

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Posted Projects', value: myPostedProjects.length || 2, icon: '📋', color: 'text-accent' },
                  { label: 'Active Contracts', value: user.activeProjects?.length || 1, icon: '🤝', color: 'text-success' },
                  { label: 'Total Spent', value: `$${totalSpent.toLocaleString()}`, icon: '💰', color: 'text-purple-400' },
                  { label: 'Saved Devs', value: savedDevs.length, icon: '❤️', color: 'text-red-400' },
                ].map((s, i) => (
                  <div key={i} className="glass-panel rounded-2xl p-5">
                    <div className="text-2xl mb-3">{s.icon}</div>
                    <div className={`font-display font-bold text-2xl ${s.color}`}>{s.value}</div>
                    <div className="text-muted text-sm mt-1">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Active Contract Progress */}
              {user.activeProjects && user.activeProjects.length > 0 && (
                <div className="glass-panel rounded-2xl p-6">
                  <h2 className="font-display font-semibold text-foreground mb-4">Active Contracts</h2>
                  <div className="space-y-4">
                    {user.activeProjects.map(project => (
                      <div key={project.id} className="p-4 bg-surface/40 rounded-xl border border-white/5">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="font-medium text-foreground text-sm">{project.title}</div>
                            <div className="text-muted text-xs mt-0.5">Due: {project.deadline}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-accent font-bold">${project.earnings.toLocaleString()}</div>
                            <button onClick={() => toast.success('Milestone approved! Payment released. (Demo)')} className="text-xs text-success hover:text-success/80 mt-1 block">Approve Milestone →</button>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-surface rounded-full">
                            <div className="h-full bg-gradient-to-r from-purple-400 to-accent-2 rounded-full" style={{ width: `${project.progress}%` }} />
                          </div>
                          <span className="text-xs text-muted">{project.progress}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Browse Top Developers */}
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-display font-semibold text-foreground">Top Available Developers</h2>
                  <Link href="/developers" className="text-accent text-xs hover:text-accent/80">View all →</Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {developersData.slice(0, 3).map(dev => (
                    <Link key={dev.id} href={`/developers/${dev.id}`} className="p-4 bg-surface/40 rounded-xl border border-white/5 hover:border-accent/20 transition-all group">
                      <div className="flex items-center gap-3 mb-3">
                        <img src={dev.avatar} alt={dev.nameEn} className="w-10 h-10 rounded-xl object-cover" />
                        <div>
                          <div className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">{dev.nameEn}</div>
                          <div className="text-xs text-muted">{dev.title}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-accent font-bold text-sm">${dev.hourlyRate}/hr</span>
                        <span className="text-xs text-muted">⭐ {dev.rating}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MY PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-muted text-sm">{myPostedProjects.length} projects posted</p>
                <Link href="/post-project" className="px-4 py-2 bg-accent-2/10 text-purple-300 border border-accent-2/20 rounded-xl text-xs hover:bg-accent-2/20 transition-colors">
                  + Post New Project
                </Link>
              </div>
              {myPostedProjects.length > 0 ? myPostedProjects.map(p => (
                <div key={p.id} className="glass-panel rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-medium text-foreground">{p.title}</h3>
                    <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">{p.status}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {p.skills.slice(0, 4).map(s => <span key={s} className="px-2 py-0.5 bg-surface/60 border border-white/10 rounded-md text-xs text-muted">{s}</span>)}
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted">{p.proposals} proposals</span>
                    <span className="text-accent">${p.budget.min.toLocaleString()} – ${p.budget.max.toLocaleString()}</span>
                  </div>
                </div>
              )) : (
                // Show sample open projects from data
                projectsData.slice(0, 3).map(p => (
                  <div key={p.id} className="glass-panel rounded-2xl p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-foreground">{p.title}</h3>
                      <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">{p.status}</span>
                    </div>
                    <p className="text-muted text-sm mb-3 line-clamp-2">{p.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-muted">{p.proposals} proposals</span>
                      <span className="text-accent font-bold">${p.budget.min.toLocaleString()} – ${p.budget.max.toLocaleString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* SAVED DEVELOPERS */}
          {activeTab === 'saved' && (
            <div className="space-y-4">
              <p className="text-muted text-sm">{savedDevs.length} saved developers</p>
              {savedDevs.length > 0 ? savedDevs.map(dev => (
                <div key={dev.id} className="glass-panel rounded-2xl p-5 flex items-center gap-4">
                  <img src={dev.avatar} alt={dev.nameEn} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-foreground">{dev.nameEn}</div>
                    <div className="text-muted text-sm">{dev.title}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted">⭐ {dev.rating}</span>
                      <span className="text-xs text-muted">•</span>
                      <span className="text-xs text-muted">{dev.location}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-accent font-bold">${dev.hourlyRate}/hr</div>
                    <Link href={`/developers/${dev.id}`} className="text-xs text-muted hover:text-accent transition-colors mt-1 block">View Profile →</Link>
                  </div>
                </div>
              )) : (
                developersData.slice(0, 4).map(dev => (
                  <div key={dev.id} className="glass-panel rounded-2xl p-5 flex items-center gap-4">
                    <img src={dev.avatar} alt={dev.nameEn} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground">{dev.nameEn}</div>
                      <div className="text-muted text-sm">{dev.title}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted">⭐ {dev.rating}</span>
                        <span className="text-xs text-muted">{dev.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-accent font-bold">${dev.hourlyRate}/hr</div>
                      <Link href={`/developers/${dev.id}`} className="text-xs text-muted hover:text-accent transition-colors mt-1 block">View →</Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* PAYMENTS */}
          {activeTab === 'payments' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: 'In Escrow', value: '$34,000', desc: 'Held for active contracts', icon: '🔒', color: 'text-yellow-400' },
                  { label: 'Total Spent', value: '$142,000', desc: 'All time', icon: '💸', color: 'text-red-400' },
                  { label: 'This Month', value: '$18,200', desc: 'Released payments', icon: '✅', color: 'text-success' },
                ].map((s, i) => (
                  <div key={i} className="glass-panel rounded-2xl p-6">
                    <div className="text-2xl mb-3">{s.icon}</div>
                    <div className={`font-display font-bold text-2xl ${s.color}`}>{s.value}</div>
                    <div className="text-foreground text-sm font-medium mt-1">{s.label}</div>
                    <div className="text-muted text-xs">{s.desc}</div>
                  </div>
                ))}
              </div>

              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display font-semibold text-foreground mb-4">Payment Methods</h2>
                <div className="space-y-3">
                  {[
                    { method: 'Visa •••• 4821', type: 'Credit Card', default: true },
                    { method: 'STC Pay', type: 'Mobile Wallet', default: false },
                    { method: 'Bank Transfer (Al Rajhi)', type: 'Bank', default: false },
                  ].map((pm, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-surface/40 rounded-xl border border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-surface rounded-lg flex items-center justify-center text-sm">💳</div>
                        <div>
                          <div className="text-sm text-foreground">{pm.method}</div>
                          <div className="text-xs text-muted">{pm.type}</div>
                        </div>
                      </div>
                      {pm.default && <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full">Default</span>}
                    </div>
                  ))}
                </div>
                <button onClick={() => toast.success('Payment method added! (Demo)')} className="mt-4 w-full py-2.5 border border-dashed border-white/20 rounded-xl text-sm text-muted hover:text-foreground hover:border-white/30 transition-all">
                  + Add Payment Method
                </button>
              </div>
            </div>
          )}

          {activeTab === 'contracts' && (
            <div className="space-y-4">
              {user.activeProjects && user.activeProjects.length > 0 ? user.activeProjects.map(p => (
                <div key={p.id} className="glass-panel rounded-2xl p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-foreground">{p.title}</h3>
                    <span className="px-3 py-1 bg-success/10 text-success text-xs rounded-full">Active</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                    <div className="p-3 bg-surface/40 rounded-xl">
                      <div className="text-accent font-bold">${p.earnings.toLocaleString()}</div>
                      <div className="text-muted text-xs">Paid</div>
                    </div>
                    <div className="p-3 bg-surface/40 rounded-xl">
                      <div className="text-foreground font-bold">{p.progress}%</div>
                      <div className="text-muted text-xs">Progress</div>
                    </div>
                    <div className="p-3 bg-surface/40 rounded-xl">
                      <div className="text-foreground font-bold text-sm">{p.deadline}</div>
                      <div className="text-muted text-xs">Deadline</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => toast.success('Message sent! (Demo)')} className="flex-1 py-2 bg-accent/10 text-accent border border-accent/20 rounded-xl text-sm hover:bg-accent/20 transition-colors">
                      Message Developer
                    </button>
                    <button onClick={() => toast.success('Milestone approved! $8,500 released. (Demo)')} className="flex-1 py-2 bg-success/10 text-success border border-success/20 rounded-xl text-sm hover:bg-success/20 transition-colors">
                      ✅ Approve Milestone
                    </button>
                  </div>
                </div>
              )) : (
                <div className="glass-panel rounded-2xl p-12 text-center">
                  <div className="text-4xl mb-4">🤝</div>
                  <p className="text-foreground font-medium">No active contracts</p>
                  <p className="text-muted text-sm mt-1 mb-4">Post a project to start hiring</p>
                  <Link href="/post-project" className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent/10 text-accent border border-accent/20 rounded-xl text-sm hover:bg-accent/20 transition-colors">
                    Post a Project →
                  </Link>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
