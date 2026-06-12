'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  type: 'developer' | 'client';
  metric?: string;
  metricLabel?: string;
}

const testimonials: Testimonial[] = [
{
  quote: "Finally a platform that doesn't treat developers like commodities. The verification process is real — clients actually pay more because they trust the quality badge.",
  name: 'Omar Al-Farsi',
  role: 'Senior React Engineer',
  company: 'Dubai, UAE',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d4eb1b10-1770273970175.png",
  type: 'developer',
  metric: '+$1,800',
  metricLabel: 'extra/project vs Upwork'
},
{
  quote: "We hired 3 developers from Futcatively in 2 weeks. All three passed our internal code review on the first PR. Never happened with Fiverr.",
  name: 'Priya Krishnamurthy',
  role: 'VP Engineering',
  company: 'TechScale, Bangalore',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1005e4f46-1769539484670.png",
  type: 'client',
  metric: '3/3',
  metricLabel: 'devs passed code review'
},
{
  quote: "كمبرمج عربي، كنت أشعر دائماً أن المنصات الأخرى ليست مصممة لنا. Futcatively يفهم كيف نعمل.",
  name: 'Youssef Benali',
  role: 'Full-Stack Developer',
  company: 'Casablanca, Morocco',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_155500033-1770477819950.png",
  type: 'developer',
  metric: '94/100',
  metricLabel: 'quality score achieved'
},
{
  quote: "The escrow system is bulletproof. Milestone approved, money in my wallet in 30 seconds. Not 5-7 business days. 30 seconds.",
  name: 'Nadia Hassan',
  role: 'Backend Engineer',
  company: 'Cairo, Egypt',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a23cb0e8-1768556523264.png",
  type: 'developer',
  metric: '30 sec',
  metricLabel: 'payment release time'
},
{
  quote: "The code quality reports saved us from a bad hire. The platform flagged issues we would have missed in our own interview process.",
  name: 'Marcus Johnson',
  role: 'CTO',
  company: 'Nexus Labs, Austin TX',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bccea856-1772116605176.png",
  type: 'client',
  metric: '$40K',
  metricLabel: 'saved on bad hire'
},
{
  quote: "I went from Upwork to Futcatively and my hourly rate went up 35% in 3 months. The verification badge is worth its weight in gold.",
  name: 'Fatima Al-Zahraa',
  role: 'Mobile Developer (Flutter)',
  company: 'Amman, Jordan',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1faebea67-1772340489273.png",
  type: 'developer',
  metric: '+35%',
  metricLabel: 'hourly rate increase'
},
{
  quote: "The GitHub portfolio sync is a game changer. Clients can see my actual code quality before even talking to me. Conversion rate went through the roof.",
  name: 'Tariq Al-Mahmoud',
  role: 'DevOps Engineer',
  company: 'Riyadh, Saudi Arabia',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_15752c888-1768376183368.png",
  type: 'developer',
  metric: '3.2x',
  metricLabel: 'more client responses'
},
{
  quote: "We've cut our developer onboarding time by 60%. The verification system means we skip the first 2 weeks of 'is this person actually good?' anxiety.",
  name: 'Lena Hoffman',
  role: 'Engineering Manager',
  company: 'Berlin Startup GmbH',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a7fa5ad0-1763300957992.png",
  type: 'client',
  metric: '-60%',
  metricLabel: 'onboarding time'
}];


const stats = [
{ value: '12,400+', label: 'Verified Developers', icon: '👨‍💻' },
{ value: '$4.2M+', label: 'Paid to Developers', icon: '💰' },
{ value: '94/100', label: 'Avg Quality Score', icon: '⭐' },
{ value: '89%', label: 'Client Repeat Rate', icon: '🔄' },
{ value: '0.3 sec', label: 'Avg Payment Time', icon: '⚡' },
{ value: '47', label: 'Countries Active', icon: '🌍' },
{ value: '92%', label: 'Developer Keeps', icon: '💵' },
{ value: '6%', label: 'Pass Verification', icon: '🏆' },
];


function TestimonialCard({ testimonial }: {testimonial: Testimonial;}) {
  return (
    <div className="w-[380px] glass-panel rounded-card p-6 flex flex-col gap-4 shrink-0 cursor-default hover:border-accent/20 transition-colors duration-300 group">
      {/* Quote */}
      <p className="text-foreground/80 text-sm leading-relaxed flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Metric */}
      {testimonial.metric &&
      <div className="flex items-center gap-3 p-3 rounded-xl bg-accent/5 border border-accent/10">
          <span className="font-display font-extrabold text-2xl text-accent">{testimonial.metric}</span>
          <span className="text-xs text-muted font-mono-code">{testimonial.metricLabel}</span>
        </div>
      }

      {/* Author */}
      <div className="flex items-center gap-3 pt-3 border-t border-white/5">
        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-accent/10">
          <AppImage
            src={testimonial.avatar}
            alt={`${testimonial.name} profile photo`}
            width={40}
            height={40}
            className="w-full h-full object-cover" />
          
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display font-semibold text-sm text-foreground truncate">{testimonial.name}</div>
          <div className="text-xs text-muted font-mono-code truncate">{testimonial.role} · {testimonial.company}</div>
        </div>
        <span
          className="px-2 py-0.5 rounded text-xs font-mono-code shrink-0"
          style={{
            background: testimonial.type === 'developer' ? 'rgba(0,212,255,0.08)' : 'rgba(124,58,237,0.08)',
            color: testimonial.type === 'developer' ? '#00D4FF' : '#A78BFA',
            border: `1px solid ${testimonial.type === 'developer' ? 'rgba(0,212,255,0.15)' : 'rgba(124,58,237,0.15)'}`
          }}>
          
          {testimonial.type === 'developer' ? 'Dev' : 'Client'}
        </span>
      </div>
    </div>);

}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1 = [...testimonials, ...testimonials];
  const row2 = [...testimonials.slice(4), ...testimonials.slice(0, 4), ...testimonials.slice(4), ...testimonials.slice(0, 4)];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              setTimeout(() => el.classList.add('is-visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="developers" ref={sectionRef} className="py-32 relative overflow-hidden" style={{ background: '#080E14' }}>
      {/* Globe image background */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'url(/testimonials-img.png)', backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.09, filter: 'saturate(0.9)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #080E14 0%, rgba(8,14,20,0.5) 40%, rgba(8,14,20,0.5) 60%, #080E14 100%)', zIndex: 1, pointerEvents: 'none' }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-2/20 to-transparent" style={{ zIndex: 2 }} />

      {/* Stats Bar */}
      <div className="max-w-container mx-auto px-6 lg:px-12 mb-20">
        <div className="text-center mb-16 reveal-item" style={{ position: 'relative', zIndex: 2 }}>
          <span className="badge-violet px-3 py-1.5 rounded-full text-xs font-mono-code inline-flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            Social Proof
          </span>
          <h2 className="font-display font-extrabold text-4xl md:text-6xl text-foreground tracking-tight mb-4">
            Trusted by developers
            <br />
            <span className="gradient-text-cyan">across the globe</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {stats.map((stat, i) =>
          <div
            key={i}
            className="reveal-item glass-panel rounded-card p-5 text-center group hover:border-accent/20 transition-all duration-300"
            style={{ transitionDelay: `${i * 0.08}s` }}>
            
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="font-display font-extrabold text-xl text-foreground group-hover:text-accent transition-colors duration-300">
                {stat.value}
              </div>
              <div className="text-xs text-muted font-mono-code mt-1">{stat.label}</div>
            </div>
          )}
        </div>
      </div>

      {/* Marquee Testimonials */}
      <div className="relative" style={{ zIndex: 2 }}>
        {/* Gradient masks */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

        {/* Row 1: Left */}
        <div className="overflow-hidden mb-5">
          <div className="flex gap-5 animate-marquee-left marquee-track w-max py-2 px-5">
            {row1.map((t, i) =>
            <TestimonialCard key={i} testimonial={t} />
            )}
          </div>
        </div>

        {/* Row 2: Right */}
        <div className="overflow-hidden">
          <div className="flex gap-5 animate-marquee-right marquee-track w-max py-2 px-5">
            {row2.map((t, i) =>
            <TestimonialCard key={i} testimonial={t} />
            )}
          </div>
        </div>
      </div>
    </section>);

}