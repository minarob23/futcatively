'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import companiesData from '@/data/companies.json';
import toast from 'react-hot-toast';

const verificationColors: Record<string, string> = {
  Bronze: 'text-amber-600 border-amber-600/30 bg-amber-600/10',
  Silver: 'text-slate-300 border-slate-300/30 bg-slate-300/10',
  Gold: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
  Platinum: 'text-cyan-300 border-cyan-300/30 bg-cyan-300/10',
};

export default function CompanyDetailPage() {
  const params = useParams();
  const company = companiesData.find(c => c.id === params.id);

  if (!company) {
    return (
      <main className="min-h-screen bg-primary text-foreground flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🏢</div>
          <p className="text-foreground font-medium mb-2">Company not found</p>
          <Link href="/companies" className="text-accent hover:underline">← Back to Browse Companies</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-primary text-foreground">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      
      <div className="pt-28 pb-20">
        {/* Cover & Header */}
        <div className="relative h-64 bg-gradient-to-br from-accent/10 to-accent-2/10 overflow-hidden mb-20">
          <img src={company.coverImage} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 px-4 md:px-6">
            <div className="max-w-container mx-auto">
              <div className="flex items-end gap-6 pb-6">
                <img src={company.logo} alt={company.nameEn} className="w-32 h-32 rounded-2xl border-4 border-primary object-cover shadow-2xl" />
                <div className="flex-1 pb-2">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h1 className="font-display font-bold text-3xl text-foreground mb-1">{company.nameEn}</h1>
                      <p className="text-lg text-muted mb-2">{company.nameAr}</p>
                      <p className="text-accent font-medium">{company.type}</p>
                    </div>
                    <div className={`px-3 py-1.5 rounded-xl border text-sm font-medium ${verificationColors[company.verificationLevel]}`}>
                      🏆 {company.verificationLevel}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 md:px-6 max-w-container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display font-semibold text-foreground text-xl mb-4">About</h2>
                <p className="text-muted mb-3">{company.bio}</p>
                <p className="text-muted">{company.bioAr}</p>
              </div>

              {/* Services */}
              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display font-semibold text-foreground text-xl mb-4">Services</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {company.services.map(service => (
                    <div key={service} className="px-4 py-3 bg-surface/40 rounded-xl border border-white/5 text-sm text-foreground">
                      {service}
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display font-semibold text-foreground text-xl mb-4">Technologies</h2>
                <div className="flex flex-wrap gap-2">
                  {company.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1.5 bg-accent/5 text-accent border border-accent/10 rounded-lg text-sm font-mono-code">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Portfolio */}
              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display font-semibold text-foreground text-xl mb-4">Portfolio</h2>
                <div className="space-y-4">
                  {company.portfolio.map((project, i) => (
                    <div key={i} className="p-5 bg-surface/40 rounded-xl border border-white/5">
                      <div className="flex gap-4">
                        <img src={project.image} alt={project.title} className="w-20 h-20 rounded-lg object-cover" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-1">{project.title}</h3>
                          <p className="text-sm text-muted mb-2">{project.description}</p>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {project.tech.map(t => (
                              <span key={t} className="px-2 py-0.5 bg-accent/5 text-accent border border-accent/10 rounded text-xs font-mono-code">
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-accent font-bold">${project.value.toLocaleString()}</span>
                            <span className="text-muted">{project.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clients */}
              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display font-semibold text-foreground text-xl mb-4">Notable Clients</h2>
                <div className="flex flex-wrap gap-3">
                  {company.clients.map(client => (
                    <div key={client} className="px-4 py-2 bg-surface/40 rounded-xl border border-white/5 text-sm text-foreground font-medium">
                      {client}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="font-display font-semibold text-foreground mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Team Size</span>
                    <span className="text-accent font-bold">{company.teamSize} members</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Founded</span>
                    <span className="text-foreground font-medium">{company.founded}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Projects</span>
                    <span className="text-accent font-bold">{company.completedProjects}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Rating</span>
                    <span className="text-accent font-bold">{company.rating} ⭐</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Reviews</span>
                    <span className="text-foreground font-medium">{company.reviews}</span>
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="font-display font-semibold text-foreground mb-4">Pricing</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-3xl font-bold text-accent mb-1">${company.hourlyRate}/hr</div>
                    <div className="text-sm text-muted">Hourly Rate</div>
                  </div>
                  <div className="pt-3 border-t border-white/5">
                    <div className="text-xl font-bold text-foreground mb-1">${company.projectMinBudget.toLocaleString()}+</div>
                    <div className="text-sm text-muted">Minimum Project Budget</div>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="font-display font-semibold text-foreground mb-4">Location</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-foreground">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{company.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted text-sm">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{company.timezone}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {company.languages.map(lang => (
                      <span key={lang} className="px-2 py-1 bg-surface/40 rounded text-xs text-muted">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="font-display font-semibold text-foreground mb-4">Certifications</h3>
                <div className="space-y-2">
                  {company.certifications.map(cert => (
                    <div key={cert} className="flex items-center gap-2 text-sm text-foreground">
                      <span className="text-accent">✓</span>
                      {cert}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => toast.success('Contact request sent! (Demo)')}
                className="w-full btn-primary py-4 text-center font-bold"
              >
                Contact Company
              </button>
              <Link href="/companies" className="block w-full btn-secondary py-3 text-center font-medium">
                ← Back to Browse Companies
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
