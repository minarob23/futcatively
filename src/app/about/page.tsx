import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const teamMembers = [
{
  name: 'Youssef Al-Khatib',
  nameAr: 'يوسف الخطيب',
  role: 'Co-Founder & CEO',
  bio: 'Former engineering lead at Careem. 10 years building developer tools and marketplace platforms.',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10b297d8a-1763295238550.png",
  avatarAlt: 'Youssef Al-Khatib, Co-Founder and CEO of Futcatively, former Careem engineering lead'
},
{
  name: 'Dina Aziz',
  nameAr: 'دينا عزيز',
  role: 'Co-Founder & CTO',
  bio: 'PhD in Computer Science. Built developer assessment systems used by 200+ companies across MENA.',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_11b3df0b3-1772952555612.png",
  avatarAlt: 'Dina Aziz, Co-Founder and CTO of Futcatively, PhD in Computer Science'
},
{
  name: 'Faris Al-Omari',
  nameAr: 'فارس العمري',
  role: 'Head of Developer Experience',
  bio: 'Open source contributor with 15K+ GitHub stars. Passionate about developer tooling and community.',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18b82d456-1772215261872.png",
  avatarAlt: 'Faris Al-Omari, Head of Developer Experience at Futcatively, open source contributor'
},
{
  name: 'Mona Saleh',
  nameAr: 'منى صالح',
  role: 'Head of Growth',
  bio: 'Scaled two MENA startups from 0 to 100K users. Expert in developer community building.',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_11fb80d0e-1772661554644.png",
  avatarAlt: 'Mona Saleh, Head of Growth at Futcatively, startup scaling expert'
}];


const roadmapPhases = [
{
  phase: 'Phase 1',
  title: 'Developer-First Launch',
  status: 'Active',
  period: 'Q1 2025 – Q4 2025',
  items: [
  'Core platform: developer profiles, project posting, escrow',
  'Futcatively Quality Score (FQS) system',
  'GitHub integration and code analysis',
  'Arabic + English bilingual support',
  'Focus: Software developers and engineers']

},
{
  phase: 'Phase 2',
  title: 'Expand to Designers & Creatives',
  status: 'Upcoming',
  period: 'Q1 2026 – Q3 2026',
  items: [
  'UI/UX designers, brand designers, illustrators',
  'Design portfolio verification system',
  'Figma and design tool integrations',
  'Design challenge arena',
  'Cross-discipline project matching']

},
{
  phase: 'Phase 3',
  title: 'Full Creative Economy',
  status: 'Planned',
  period: 'Q4 2026+',
  items: [
  'Content creators, copywriters, video editors',
  'Project management tools',
  'Team formation for large projects',
  'Enterprise API for bulk hiring',
  'Futcatively Academy: skill development courses']

}];


export default function AboutPage() {
  return (
    <main className="min-h-screen bg-primary text-foreground">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <div className="pt-28 pb-20 px-4 md:px-6 max-w-container mx-auto">
        {/* Mission Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel-subtle border border-accent/20 text-accent text-xs font-mono-code mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
            Our Mission
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Arab developers deserve a<br />
            <span className="gradient-text-cyan">global stage.</span>
          </h1>
          <p className="text-muted text-xl leading-relaxed">
            The Arab world produces exceptional software engineers. But existing platforms were built for Western markets — with English-first interfaces, payment systems that don&apos;t work in the region, and no way to verify the deep technical skills Arab developers actually have.
          </p>
          <p className="text-muted text-xl leading-relaxed mt-4">
            Futcatively fixes that. We built the platform we wished existed when we were freelancing.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-5">Why we built this</h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                In 2023, our co-founder Youssef was hiring developers for a fintech project. He posted on Fiverr and Mstqel. From Fiverr, he got 40 proposals — but had no way to verify if any of them could actually write production-quality code. From Mstqel, the interface was Arabic but the verification was still just &ldquo;years of experience.&rdquo;
              </p>
              <p>
                He ended up hiring three developers who all failed basic code reviews. The fourth hire — found through a personal referral — was exceptional. A Jordanian engineer who had been freelancing for 6 years but had no way to prove his skills on any platform.
              </p>
              <p>
                That&apos;s the problem Futcatively solves. We give skilled Arab developers a way to prove their abilities objectively, and give clients confidence that the developer they hire can actually do the job.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
            { number: '12,000+', label: 'Developers on waitlist' },
            { number: '94%', label: 'Client satisfaction rate' },
            { number: '8%', label: 'Platform fee (vs 20% Fiverr)' },
            { number: '15+', label: 'Countries represented' }]?.
            map((stat) =>
            <div key={stat?.label} className="glass-panel rounded-2xl p-5 text-center">
                <div className="font-display font-bold text-3xl text-accent mb-1">{stat?.number}</div>
                <div className="text-muted text-sm">{stat?.label}</div>
              </div>
            )}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h2 className="font-display text-3xl font-bold text-foreground mb-8">The Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers?.map((member) =>
            <div key={member?.name} className="glass-panel rounded-2xl p-5 hover:border-accent/20 transition-all duration-300">
                <img
                src={member?.avatar}
                alt={member?.avatarAlt}
                className="w-16 h-16 rounded-xl object-cover mb-4" />
              
                <div className="font-display font-semibold text-foreground mb-0.5">{member?.name}</div>
                <div className="text-muted text-xs mb-1">{member?.nameAr}</div>
                <div className="text-accent text-xs font-medium mb-3">{member?.role}</div>
                <p className="text-muted text-xs leading-relaxed">{member?.bio}</p>
              </div>
            )}
          </div>
        </div>

        {/* Roadmap */}
        <div>
          <h2 className="font-display text-3xl font-bold text-foreground mb-3">Platform Roadmap</h2>
          <p className="text-muted mb-10">We start with developers because that&apos;s where quality verification matters most. Then we expand.</p>
          <div className="space-y-6">
            {roadmapPhases?.map((phase, i) =>
            <div
              key={phase?.phase}
              className={`glass-panel rounded-2xl p-6 border ${
              phase?.status === 'Active' ? 'border-accent/30' :
              phase?.status === 'Upcoming' ? 'border-yellow-400/20' : 'border-white/5'}`
              }>
              
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  phase?.status === 'Active' ? 'bg-accent/20 text-accent border border-accent/30' :
                  phase?.status === 'Upcoming' ? 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/30' : 'bg-surface text-muted border border-white/10'}`
                  }>
                      {i + 1}
                    </div>
                    <div>
                      <span className="text-xs text-muted font-mono-code">{phase?.phase}</span>
                      <h3 className="font-display font-semibold text-foreground">{phase?.title}</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-muted text-xs">{phase?.period}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  phase?.status === 'Active' ? 'bg-success/15 text-success' :
                  phase?.status === 'Upcoming' ? 'bg-yellow-400/15 text-yellow-400' : 'bg-surface text-muted'}`
                  }>
                      {phase?.status}
                    </span>
                  </div>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {phase?.items?.map((item) =>
                <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <span className={`mt-0.5 flex-shrink-0 ${
                  phase?.status === 'Active' ? 'text-accent' : 'text-muted/40'}`
                  }>→</span>
                      {item}
                    </li>
                )}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </main>);

}