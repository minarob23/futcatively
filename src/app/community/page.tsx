'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const categories = [
  { id: 'all', name: 'All Topics', icon: '🌐', count: 1247 },
  { id: 'questions', name: 'Q&A', icon: '❓', count: 523 },
  { id: 'showcase', name: 'Showcase', icon: '🎨', count: 189 },
  { id: 'jobs', name: 'Job Board', icon: '💼', count: 342 },
  { id: 'resources', name: 'Resources', icon: '📚', count: 156 },
  { id: 'events', name: 'Events', icon: '📅', count: 37 },
];

const supportTeam = [
  {
    id: 'st1',
    name: 'Tariq Al-Mansouri',
    nameAr: 'طارق المنصوري',
    role: 'Head of Developer Support',
    roleAr: 'رئيس دعم المطورين',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_19fc6fd66-1763295153077.png',
    badge: 'Platform Admin',
    badgeColor: 'text-cyan-300 bg-cyan-300/10 border-cyan-300/30',
    specialty: 'React · Node.js · API Design',
    responseTime: '< 1 hour',
    online: true,
    solvedCount: 847,
  },
  {
    id: 'st2',
    name: 'Nour Al-Hassan',
    nameAr: 'نور الحسن',
    role: 'Community Manager',
    roleAr: 'مدير المجتمع',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1ef1089a9-1763296862327.png',
    badge: 'Moderator',
    badgeColor: 'text-violet-300 bg-violet-300/10 border-violet-300/30',
    specialty: 'Python · AI/ML · DevOps',
    responseTime: '< 2 hours',
    online: true,
    solvedCount: 634,
  },
  {
    id: 'st3',
    name: 'Khalid Benali',
    nameAr: 'خالد بن علي',
    role: 'Technical Expert',
    roleAr: 'خبير تقني',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1276650d3-1763293825965.png',
    badge: 'Expert',
    badgeColor: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    specialty: 'Go · Rust · Blockchain',
    responseTime: '< 3 hours',
    online: false,
    solvedCount: 512,
  },
  {
    id: 'st4',
    name: 'Sara Mansouri',
    nameAr: 'سارة المنصوري',
    role: 'Frontend Specialist',
    roleAr: 'متخصصة الواجهات',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1256157f4-1763298142529.png',
    badge: 'Moderator',
    badgeColor: 'text-violet-300 bg-violet-300/10 border-violet-300/30',
    specialty: 'Vue.js · Flutter · UI/UX',
    responseTime: '< 2 hours',
    online: true,
    solvedCount: 423,
  },
];

const discussions = [
  {
    id: 1,
    title: 'How to optimize React performance for large datasets?',
    titleAr: 'كيفية تحسين أداء React للبيانات الكبيرة؟',
    excerpt: 'I have a table with 50,000+ rows and filtering is causing lag. Tried virtualization but still slow...',
    author: 'Ahmed Al-Rashidi',
    authorAvatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_19fc6fd66-1763295153077.png',
    category: 'questions',
    tags: ['React', 'Performance', 'Optimization'],
    replies: 23,
    views: 1542,
    votes: 45,
    solved: true,
    timeAgo: '2 hours ago',
    acceptedAnswer: true,
  },
  {
    id: 2,
    title: 'Built a real-time Arabic chat app with WebSocket',
    titleAr: 'بنيت تطبيق دردشة عربي فوري بـ WebSocket',
    excerpt: 'Sharing my open-source Arabic chat app built with Node.js, Socket.io, and React. RTL support included!',
    author: 'Sara Mansouri',
    authorAvatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1256157f4-1763298142529.png',
    category: 'showcase',
    tags: ['WebSocket', 'Node.js', 'Arabic'],
    replies: 18,
    views: 892,
    votes: 67,
    solved: false,
    timeAgo: '5 hours ago',
    acceptedAnswer: false,
  },
  {
    id: 3,
    title: 'Senior Full-Stack Developer needed for Saudi fintech startup',
    titleAr: 'مطلوب مطور Full-Stack لشركة ناشئة سعودية',
    excerpt: 'We are a fast-growing fintech startup based in Riyadh looking for a 6-month contract senior developer...',
    author: 'Lean Technologies',
    authorAvatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1276650d3-1763293825965.png',
    category: 'jobs',
    tags: ['Full-Stack', 'Fintech', 'Saudi Arabia'],
    replies: 12,
    views: 2341,
    votes: 34,
    solved: false,
    timeAgo: '1 day ago',
    acceptedAnswer: false,
  },
  {
    id: 4,
    title: 'Best practices for securing Node.js APIs in 2026',
    titleAr: 'أفضل الممارسات لتأمين APIs في Node.js لعام 2026',
    excerpt: 'A comprehensive guide covering JWT best practices, rate limiting, input sanitization, and OWASP Top 10...',
    author: 'Yasser Al-Otaibi',
    authorAvatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_19b31bf9c-1763295924030.png',
    category: 'questions',
    tags: ['Security', 'Node.js', 'API'],
    replies: 31,
    views: 3124,
    votes: 89,
    solved: true,
    timeAgo: '3 days ago',
    acceptedAnswer: true,
  },
  {
    id: 5,
    title: 'Free Arabic TypeScript course – 20 hours of content',
    titleAr: 'كورس TypeScript عربي مجاني - 20 ساعة',
    excerpt: 'Just finished recording 20 hours of TypeScript content in Arabic. Covers basics to advanced generics...',
    author: 'Nour Al-Hassan',
    authorAvatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1ef1089a9-1763296862327.png',
    category: 'resources',
    tags: ['TypeScript', 'Tutorial', 'Arabic'],
    replies: 45,
    views: 5621,
    votes: 234,
    solved: false,
    timeAgo: '1 week ago',
    acceptedAnswer: false,
  },
];

const topContributors = [
  { name: 'Ahmed Al-Rashidi', avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_19fc6fd66-1763295153077.png', points: 2847, badge: 'Platinum', solved: 127 },
  { name: 'Sara Mansouri', avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1256157f4-1763298142529.png', points: 2134, badge: 'Gold', solved: 94 },
  { name: 'Khalid Benali', avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1276650d3-1763293825965.png', points: 1892, badge: 'Gold', solved: 83 },
  { name: 'Nour Al-Hassan', avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1ef1089a9-1763296862327.png', points: 1654, badge: 'Silver', solved: 71 },
  { name: 'Yasser Al-Otaibi', avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_19b31bf9c-1763295924030.png', points: 1321, badge: 'Silver', solved: 59 },
];

const rankColors: Record<string, string> = {
  Platinum: 'text-cyan-300',
  Gold: 'text-yellow-400',
  Silver: 'text-slate-300',
  Bronze: 'text-amber-500',
};

const statsData = [
  { label: 'Members', value: '12,847', icon: '👥', delta: '+124 this week' },
  { label: 'Discussions', value: '1,247', icon: '💬', delta: '+38 today' },
  { label: 'Answers', value: '8,934', icon: '✅', delta: '94% solved rate' },
  { label: 'Online Now', value: '342', icon: '🟢', delta: 'Active members' },
];

export default function CommunityPage() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [votedIds, setVotedIds] = useState<Set<number>>(new Set());
  const [visibleItems, setVisibleItems] = useState(false);
  const [typingText, setTypingText] = useState('');

  const fullText = 'Learn. Share. Grow Together.';

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setTypingText(fullText.slice(0, i));
      if (i === fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setVisibleItems(true), 200);
    return () => clearTimeout(t);
  }, []);

  const filteredDiscussions = discussions.filter(d =>
    (activeCategory === 'all' || d.category === activeCategory) &&
    (searchQuery === '' || d.title.toLowerCase().includes(searchQuery.toLowerCase()) || d.titleAr.includes(searchQuery))
  );

  const toggleVote = (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) { toast.error('Login to vote'); return; }
    setVotedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    toast.success(votedIds.has(id) ? 'Vote removed' : '👍 Voted!');
  };

  return (
    <main className="min-h-screen bg-primary text-foreground overflow-x-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-16 px-4 md:px-6 overflow-hidden">
        {/* Animated BG */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent/6 rounded-full blur-[150px] animate-[pulse_5s_ease-in-out_infinite]" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-violet-500/7 rounded-full blur-[100px] animate-[pulse_4s_ease-in-out_1s_infinite]" />
          <div className="absolute top-20 right-1/5 w-60 h-60 bg-emerald-500/6 rounded-full blur-[90px] animate-[pulse_6s_ease-in-out_2s_infinite]" />
          {/* Floating code symbols */}
          {['</', '{}', '=>', '()', '[];', '&&', '??', '||'].map((sym, i) => (
            <div
              key={sym}
              className="absolute font-mono-code text-accent/20 text-sm font-bold select-none"
              style={{
                left: `${5 + i * 12}%`,
                top: `${10 + (i * 15) % 80}%`,
                animation: `float ${4 + i % 3}s ease-in-out ${i * 0.5}s infinite alternate`,
              }}
            >
              {sym}
            </div>
          ))}
        </div>

        <div className="max-w-container mx-auto relative text-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-accent/25 text-accent text-xs font-mono-code mb-6 animate-[fadeInUp_0.6s_ease-out_both]">
            <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(0,212,255,0.9)] animate-pulse" />
            Developer Community · Support Hub
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-5 animate-[fadeInUp_0.7s_ease-out_0.1s_both] leading-tight min-h-[1.2em]">
            <span className="gradient-text-cyan">{typingText}</span>
            <span className="animate-[blink_1s_step-end_infinite] text-accent">|</span>
          </h1>

          <p className="text-muted text-xl max-w-2xl mx-auto mb-10 animate-[fadeInUp_0.7s_ease-out_0.2s_both] leading-relaxed">
            Join thousands of Arab developers sharing knowledge, showcasing projects, and helping each other succeed —
            backed by our <span className="text-accent">expert support team</span>.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 animate-[fadeInUp_0.7s_ease-out_0.3s_both]">
            {statsData.map(stat => (
              <div key={stat.label} className="glass-panel-subtle px-5 py-4 rounded-2xl border border-white/8 text-center min-w-[130px]">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="font-display font-bold text-xl text-foreground">{stat.value}</div>
                <div className="text-xs text-muted mt-0.5">{stat.label}</div>
                <div className="text-xs text-accent/70 mt-0.5">{stat.delta}</div>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="max-w-2xl mx-auto mb-8 animate-[fadeInUp_0.7s_ease-out_0.35s_both]">
            <div className="relative">
              <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search discussions, questions, resources..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full px-5 py-4 pl-14 bg-surface/60 border border-white/12 rounded-2xl text-foreground placeholder:text-muted focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/15 transition-all text-base"
              />
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 animate-[fadeInUp_0.7s_ease-out_0.4s_both]">
            {user ? (
              <button
                onClick={() => toast.success('Discussion editor coming soon!')}
                className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-base font-bold shadow-[0_0_30px_rgba(0,212,255,0.25)] hover:scale-105 transition-all"
              >
                <span>✍️</span> Start a Discussion
              </button>
            ) : (
              <Link href="/login" className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-base font-bold shadow-[0_0_30px_rgba(0,212,255,0.25)] hover:scale-105 transition-all">
                <span>🚀</span> Join Community
              </Link>
            )}
            <Link href="/developers" className="btn-secondary inline-flex items-center gap-2 px-6 py-3.5 text-base">
              Browse Developers →
            </Link>
          </div>
        </div>
      </section>

      {/* ── SUPPORT TEAM ─────────────────────────────────── */}
      <section className="py-16 px-4 md:px-6 border-t border-white/5">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel-subtle border border-accent/20 text-accent text-xs font-mono-code mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
              Dedicated Support
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Meet Our <span className="gradient-text-cyan">Support Team</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Expert developers and community managers here to help you with technical questions, platform onboarding, and project guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {supportTeam.map((member, idx) => (
              <div
                key={member.id}
                className="group glass-panel rounded-2xl p-5 border border-white/8 hover:border-accent/30 transition-all duration-400 hover:shadow-[0_0_40px_rgba(0,212,255,0.08)] hover:-translate-y-1.5 relative overflow-hidden"
                style={{
                  opacity: visibleItems ? 1 : 0,
                  transform: visibleItems ? 'translateY(0)' : 'translateY(30px)',
                  transition: `opacity 0.5s ease ${idx * 0.1}s, transform 0.5s ease ${idx * 0.1}s, border-color 0.3s, box-shadow 0.3s`,
                }}
              >
                {/* Hover shimmer */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-violet-500/5 rounded-2xl" />
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
                </div>

                {/* Online indicator */}
                <div className="absolute top-4 right-4">
                  {member.online ? (
                    <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-400/10 rounded-full border border-emerald-400/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)] animate-pulse" />
                      <span className="text-[10px] text-emerald-400 font-medium">Online</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 px-2 py-0.5 bg-muted/10 rounded-full border border-white/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted/50" />
                      <span className="text-[10px] text-muted">Away</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <div className={`w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-white/10 group-hover:ring-accent/30 transition-all duration-300`}>
                      <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border mb-3 ${member.badgeColor}`}>
                    {member.badge}
                  </span>

                  <h3 className="font-display font-semibold text-foreground text-sm mb-0.5 group-hover:text-accent transition-colors">{member.name}</h3>
                  <p className="text-muted text-xs mb-1">{member.role}</p>
                  <p className="text-muted/60 text-[10px] font-mono-code mb-4">{member.nameAr} · {member.roleAr}</p>

                  <div className="w-full space-y-2 text-xs">
                    <div className="flex justify-between text-muted">
                      <span>Specialty</span>
                      <span className="text-foreground/60 text-right max-w-[120px] truncate">{member.specialty}</span>
                    </div>
                    <div className="flex justify-between text-muted">
                      <span>Response</span>
                      <span className="text-emerald-400 font-medium">{member.responseTime}</span>
                    </div>
                    <div className="flex justify-between text-muted">
                      <span>Solved</span>
                      <span className="text-accent font-bold">{member.solvedCount}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => toast.success(`Connecting with ${member.name}...`)}
                    className="mt-4 w-full py-2 text-xs font-medium border border-white/10 rounded-xl text-muted hover:text-accent hover:border-accent/25 hover:bg-accent/5 transition-all"
                  >
                    Contact Support
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ─────────────────────────────────── */}
      <section className="pb-20 px-4 md:px-6 border-t border-white/5 pt-10">
        <div className="max-w-container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-5">
              {/* Categories */}
              <div className="glass-panel rounded-2xl p-5 border border-white/8">
                <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-accent/20 flex items-center justify-center text-xs">📂</div>
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                        activeCategory === cat.id
                          ? 'bg-accent/10 text-accent border border-accent/25 shadow-[0_0_15px_rgba(0,212,255,0.08)]'
                          : 'text-muted hover:text-foreground hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{cat.icon}</span>
                        {cat.name}
                      </span>
                      <span className={`text-xs font-mono-code px-1.5 py-0.5 rounded-md ${activeCategory === cat.id ? 'bg-accent/20' : 'bg-surface/60'}`}>
                        {cat.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Top Contributors */}
              <div className="glass-panel rounded-2xl p-5 border border-white/8">
                <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-base">🏆</span> Top Contributors
                </h3>
                <div className="space-y-3">
                  {topContributors.map((contributor, i) => (
                    <div key={i} className="flex items-center gap-3 group">
                      <div className="relative flex-shrink-0">
                        <img src={contributor.avatar} alt={contributor.name} className="w-9 h-9 rounded-xl object-cover ring-1 ring-white/10 group-hover:ring-accent/25 transition-all" />
                        <span className={`absolute -top-1 -right-1 w-5 h-5 rounded-full text-primary text-[9px] font-bold flex items-center justify-center shadow-lg ${
                          i === 0 ? 'bg-yellow-400 text-yellow-900' :
                          i === 1 ? 'bg-slate-300 text-slate-700' :
                          i === 2 ? 'bg-amber-600 text-amber-100' :
                          'bg-surface border border-white/10 text-muted text-[8px]'
                        }`}>
                          {i + 1}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-foreground truncate group-hover:text-accent transition-colors">{contributor.name}</div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className={`text-xs font-medium ${rankColors[contributor.badge]}`}>{contributor.badge}</span>
                          <span className="text-muted/50">·</span>
                          <span className="text-xs text-muted">{contributor.points.toLocaleString()} pts</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-xs text-accent font-bold">{contributor.solved}</div>
                        <div className="text-[10px] text-muted">solved</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Community Stats */}
              <div className="glass-panel rounded-2xl p-5 border border-white/8">
                <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-base">📊</span> Community Stats
                </h3>
                <div className="space-y-3">
                  {statsData.map(stat => (
                    <div key={stat.label} className="flex justify-between items-center">
                      <span className="text-sm text-muted flex items-center gap-1.5">
                        <span>{stat.icon}</span>{stat.label}
                      </span>
                      <span className="text-sm font-bold text-accent">{stat.value}</span>
                    </div>
                  ))}
                </div>

                {/* Tags cloud */}
                <div className="mt-4 pt-4 border-t border-white/5">
                  <div className="text-xs text-muted mb-2 font-mono-code uppercase">Trending Tags</div>
                  <div className="flex flex-wrap gap-1.5">
                    {['React', 'TypeScript', 'AI/ML', 'Node.js', 'Flutter', 'Blockchain'].map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-accent/8 text-accent/80 border border-accent/15 rounded-md text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Discussions Feed */}
            <div className="lg:col-span-3 space-y-4">
              {/* Ask Button */}
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-display font-semibold text-foreground text-lg">
                  {activeCategory === 'all' ? 'Latest Discussions' : categories.find(c => c.id === activeCategory)?.name}
                </h2>
                <button
                  onClick={() => user ? toast.success('Question editor coming soon!') : window.location.href = '/login'}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent/20 to-violet-400/20 text-accent border border-accent/30 rounded-xl text-sm font-medium hover:from-accent/30 hover:to-violet-400/30 hover:shadow-[0_0_20px_rgba(0,212,255,0.15)] transition-all"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Ask Question
                </button>
              </div>

              {filteredDiscussions.length > 0 ? (
                filteredDiscussions.map((discussion, idx) => (
                  <div
                    key={discussion.id}
                    className="group glass-panel rounded-2xl p-6 border border-white/8 hover:border-accent/20 transition-all duration-300 hover:shadow-[0_4px_30px_rgba(0,212,255,0.06)] relative overflow-hidden"
                    style={{
                      opacity: visibleItems ? 1 : 0,
                      transform: visibleItems ? 'translateY(0)' : 'translateY(20px)',
                      transition: `opacity 0.4s ease ${idx * 0.08}s, transform 0.4s ease ${idx * 0.08}s`,
                    }}
                  >
                    {/* Hover shimmer */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="flex items-start gap-4">
                      {/* Vote Column */}
                      <div className="flex flex-col items-center gap-1 pt-1 flex-shrink-0">
                        <button
                          onClick={e => toggleVote(discussion.id, e)}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                            votedIds.has(discussion.id)
                              ? 'bg-accent/20 text-accent shadow-[0_0_10px_rgba(0,212,255,0.2)]'
                              : 'text-muted hover:text-accent hover:bg-accent/10 border border-transparent hover:border-accent/20'
                          }`}
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                        </button>
                        <span className={`font-display font-bold text-sm ${votedIds.has(discussion.id) ? 'text-accent' : 'text-foreground'}`}>
                          {discussion.votes + (votedIds.has(discussion.id) ? 1 : 0)}
                        </span>
                        <div className="text-[10px] text-muted">votes</div>
                      </div>

                      {/* Answer Count */}
                      <div className={`flex flex-col items-center gap-1 pt-1 flex-shrink-0 ${discussion.acceptedAnswer ? 'text-emerald-400' : 'text-muted'}`}>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                          discussion.acceptedAnswer ? 'bg-emerald-400/15 border-emerald-400/30' : 'border-white/10'
                        }`}>
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                        </div>
                        <span className="font-display font-bold text-sm">{discussion.replies}</span>
                        <div className="text-[10px]">answers</div>
                      </div>

                      {/* Main */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-1">
                          <div className="flex-1">
                            <Link href={`/community/${discussion.id}`} className="font-display font-semibold text-foreground text-base group-hover:text-accent transition-colors leading-snug">
                              {discussion.title}
                            </Link>
                            <div className="text-xs text-muted/60 mt-0.5 font-mono-code">{discussion.titleAr}</div>
                          </div>
                          {discussion.solved && (
                            <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-400/10 text-emerald-400 border border-emerald-400/25 rounded-full text-xs font-medium shrink-0">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                              Solved
                            </span>
                          )}
                        </div>

                        <p className="text-muted text-sm mb-3 line-clamp-2 leading-relaxed">{discussion.excerpt}</p>

                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          {discussion.tags.map(tag => (
                            <span key={tag} className="px-2.5 py-0.5 bg-accent/8 text-accent/80 border border-accent/15 rounded-md text-xs font-mono-code hover:bg-accent/15 cursor-pointer transition-colors">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img src={discussion.authorAvatar} alt={discussion.author} className="w-6 h-6 rounded-lg object-cover" />
                            <span className="text-xs text-muted">by <span className="text-foreground/70 font-medium">{discussion.author}</span></span>
                            <span className="text-muted/30">·</span>
                            <span className="text-xs text-muted">{discussion.timeAgo}</span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted">
                            <span className="flex items-center gap-1">
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                              {discussion.views.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="glass-panel rounded-2xl p-14 text-center border border-white/8">
                  <div className="text-5xl mb-4 opacity-50">🔍</div>
                  <p className="text-foreground font-medium font-display mb-2">No discussions found</p>
                  <p className="text-muted text-sm">Try adjusting your search or filter</p>
                </div>
              )}

              {filteredDiscussions.length > 0 && (
                <div className="text-center pt-6">
                  <button
                    onClick={() => toast.success('Loading more discussions...')}
                    className="px-8 py-3 border border-white/10 rounded-xl text-sm text-muted hover:text-foreground hover:border-accent/25 hover:bg-accent/5 transition-all group"
                  >
                    Load More Discussions
                    <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity">↓</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS (StackOverflow style guide) ──── */}
      <section className="py-16 px-4 md:px-6 border-t border-white/5">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              How the <span className="gradient-text-cyan">Community Works</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">Knowledge sharing, powered by developers — for developers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: '❓',
                title: 'Ask a Question',
                titleAr: 'اطرح سؤالاً',
                desc: 'Share your technical problem, add code samples, and tag relevant technologies. The community gets notified.',
                color: 'from-accent/20 to-cyan-400/10',
                border: 'border-accent/20',
              },
              {
                icon: '✅',
                title: 'Get Verified Answers',
                titleAr: 'احصل على إجابات موثوقة',
                desc: 'Experts and moderators answer. Mark the best answer as accepted to help future developers with the same issue.',
                color: 'from-emerald-400/20 to-teal-400/10',
                border: 'border-emerald-400/20',
              },
              {
                icon: '🏆',
                title: 'Earn Points & Badges',
                titleAr: 'اكسب نقاطاً وشارات',
                desc: 'Get reputation points for quality answers and questions. Unlock badges and climb the contributor leaderboard.',
                color: 'from-yellow-400/20 to-amber-400/10',
                border: 'border-yellow-400/20',
              },
            ].map((step, i) => (
              <div key={i} className={`glass-panel rounded-2xl p-6 border ${step.border} bg-gradient-to-br ${step.color} hover:-translate-y-1 transition-all duration-300`}>
                <div className="text-3xl mb-4">{step.icon}</div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-1">{step.title}</h3>
                <p className="text-xs font-mono-code text-muted/60 mb-3">{step.titleAr}</p>
                <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          from { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
          to { transform: translateY(-12px) rotate(3deg); opacity: 0.5; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      <Footer />
    </main>
  );
}
