'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import companiesData from '@/data/companies.json';

const EASE = [0.16, 1, 0.3, 1] as const;

const verificationColors: Record<string, string> = {
  Bronze: 'text-amber-600 border-amber-600/30 bg-amber-600/10',
  Silver: 'text-slate-300 border-slate-300/30 bg-slate-300/10',
  Gold: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
  Platinum: 'text-cyan-300 border-cyan-300/30 bg-cyan-300/10',
};

export default function BrowseCompaniesSection() {
  // Show top 3 companies
  const featuredCompanies = companiesData.slice(0, 3);

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: '#0a0f16' }}>
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[180px] bg-accent-2/5 pointer-events-none" />
      
      <div className="max-w-container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="badge-cyan px-3 py-1.5 rounded-full text-xs font-mono-code inline-flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Verified Development Teams
          </span>
          <h2 className="font-display font-extrabold text-4xl md:text-6xl text-foreground tracking-tight mb-6">
            Partner with
            <br />
            <span style={{ 
              background: 'linear-gradient(135deg, #00F5FF 0%, #00D4FF 50%, #A78BFA 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'brightness(1.3) drop-shadow(0 0 20px rgba(0,245,255,0.5))'
            }}>Expert Companies</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto mb-8">
            From AI specialists to full-stack agencies, find verified software development companies with proven track records.
          </p>
        </motion.div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featuredCompanies.map((company, i) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: EASE }}
            >
              <Link
                href={`/companies/${company.id}`}
                className="glass-panel rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-300 group block h-full"
              >
                {/* Cover Image */}
                <div className="relative h-40 bg-gradient-to-br from-accent/10 to-accent-2/10 overflow-hidden">
                  <img 
                    src={company.coverImage} 
                    alt="" 
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
                  
                  {/* Logo */}
                  <div className="absolute -bottom-10 left-6">
                    <img 
                      src={company.logo} 
                      alt={company.nameEn} 
                      className="w-20 h-20 rounded-xl border-4 border-primary object-cover shadow-2xl" 
                    />
                  </div>

                  {/* Verification Badge */}
                  <div className="absolute top-4 right-4">
                    <div className={`px-2.5 py-1 rounded-lg border text-xs font-bold backdrop-blur-md ${verificationColors[company.verificationLevel]}`}>
                      🏆 {company.verificationLevel}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 pt-14">
                  <h3 className="font-display font-bold text-foreground text-xl mb-1 group-hover:text-accent transition-colors">
                    {company.nameEn}
                  </h3>
                  <p className="text-sm text-muted mb-3">{company.nameAr}</p>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs text-accent font-medium px-2 py-1 bg-accent/10 rounded-lg border border-accent/20">
                      {company.type}
                    </span>
                  </div>

                  <p className="text-sm text-muted mb-4 line-clamp-2">{company.bio}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b border-white/5">
                    <div className="text-center">
                      <div className="text-accent font-bold text-base">{company.teamSize}</div>
                      <div className="text-[10px] text-muted uppercase">Team</div>
                    </div>
                    <div className="text-center">
                      <div className="text-accent font-bold text-base">{company.completedProjects}</div>
                      <div className="text-[10px] text-muted uppercase">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-accent font-bold text-base">{company.rating}</div>
                      <div className="text-[10px] text-muted uppercase">Rating</div>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {company.technologies.slice(0, 4).map(tech => (
                      <span key={tech} className="px-2 py-1 bg-accent/5 text-accent border border-accent/10 rounded text-xs font-mono-code">
                        {tech}
                      </span>
                    ))}
                    {company.technologies.length > 4 && (
                      <span className="px-2 py-1 bg-surface/50 text-muted border border-white/10 rounded text-xs">
                        +{company.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-muted">
                      <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-xs">{company.location}</span>
                    </div>
                    <div className="text-accent font-bold">
                      ${company.hourlyRate}/hr
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
        >
          <Link
            href="/companies"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-accent to-accent-2 text-white font-bold rounded-xl hover:opacity-90 transition-all duration-300 shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] group"
          >
            <span>Browse All Companies</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <p className="text-muted text-sm mt-4">
            {companiesData.length} verified companies • {companiesData.reduce((sum, c) => sum + c.teamSize, 0)}+ developers ready to work
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
        >
          {[
            { icon: '🏢', value: companiesData.length, label: 'Verified Companies' },
            { icon: '👥', value: `${companiesData.reduce((sum, c) => sum + c.teamSize, 0)}+`, label: 'Expert Developers' },
            { icon: '🚀', value: `${companiesData.reduce((sum, c) => sum + c.completedProjects, 0)}+`, label: 'Projects Delivered' },
            { icon: '⭐', value: (companiesData.reduce((sum, c) => sum + c.rating, 0) / companiesData.length).toFixed(1), label: 'Average Rating' },
          ].map((stat, i) => (
            <div key={i} className="glass-panel rounded-xl p-5 text-center hover:border-accent/20 transition-all">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-accent mb-1">{stat.value}</div>
              <div className="text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
