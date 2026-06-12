'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import companiesData from '@/data/companies.json';

const verificationColors: Record<string, string> = {
  Bronze: 'text-amber-600 border-amber-600/30 bg-amber-600/10',
  Silver: 'text-slate-300 border-slate-300/30 bg-slate-300/10',
  Gold: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
  Platinum: 'text-cyan-300 border-cyan-300/30 bg-cyan-300/10',
};

const EASE = [0.16, 1, 0.3, 1] as const;

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const types = ['all', ...Array.from(new Set(companiesData.map(c => c.type)))];
  const locations = ['all', ...Array.from(new Set(companiesData.map(c => c.location.split(',')[1]?.trim() || c.location)))];

  const filteredCompanies = companiesData.filter(company => {
    const matchesSearch = 
      company.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.nameAr.includes(searchQuery) ||
      company.bio.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = selectedType === 'all' || company.type === selectedType;
    const matchesLocation = selectedLocation === 'all' || company.location.includes(selectedLocation);

    return matchesSearch && matchesType && matchesLocation;
  });

  // Calculate stats
  const totalTeamMembers = companiesData.reduce((sum, c) => sum + c.teamSize, 0);
  const totalProjects = companiesData.reduce((sum, c) => sum + c.completedProjects, 0);
  const avgRating = (companiesData.reduce((sum, c) => sum + c.rating, 0) / companiesData.length).toFixed(1);

  return (
    <main className="min-h-screen bg-primary text-foreground">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      
      <div className="pt-28 pb-20 px-4 md:px-6 max-w-container mx-auto">
        {/* Hero Section with Stats */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-subtle border border-accent/20 text-accent text-xs font-mono-code mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
              Verified Software Development Companies
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
              Hire <span style={{ 
                background: 'linear-gradient(135deg, #00F5FF 0%, #00D4FF 50%, #A78BFA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'brightness(1.3) drop-shadow(0 0 20px rgba(0,245,255,0.5))'
              }}>Expert Teams</span>
            </h1>
            <p className="text-muted text-lg md:text-xl max-w-3xl mx-auto mb-8">
              Partner with verified software development agencies and companies. From startups to enterprises, find the perfect team for your project.
            </p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          >
            {[
              { icon: '🏢', value: companiesData.length, label: 'Companies', color: '#00D4FF' },
              { icon: '👥', value: `${totalTeamMembers}+`, label: 'Developers', color: '#10B981' },
              { icon: '🚀', value: `${totalProjects}+`, label: 'Projects Done', color: '#A78BFA' },
              { icon: '⭐', value: avgRating, label: 'Avg Rating', color: '#F59E0B' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="glass-panel rounded-2xl p-5 text-center hover:border-accent/30 transition-all duration-300"
                whileHover={{ y: -4 }}
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold mb-1" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Enhanced Filters */}
        <motion.div
          className="glass-panel rounded-2xl p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
        >
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search companies by name, services, or technologies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pl-14 bg-surface/50 border border-white/10 rounded-2xl text-foreground placeholder:text-muted focus:outline-none focus:border-accent/50 focus:bg-surface/70 transition-all text-lg"
              />
              <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Type Filter */}
              <div className="relative">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-xl text-foreground focus:outline-none focus:border-accent/50 transition-all appearance-none cursor-pointer"
                >
                  {types.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? '🏢 All Types' : type}
                    </option>
                  ))}
                </select>
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {/* Location Filter */}
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-xl text-foreground focus:outline-none focus:border-accent/50 transition-all appearance-none cursor-pointer"
                >
                  {locations.map(loc => (
                    <option key={loc} value={loc}>
                      {loc === 'all' ? '📍 All Locations' : loc}
                    </option>
                  ))}
                </select>
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-2 px-4 py-3 bg-surface/50 border border-white/10 rounded-xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex-1 py-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-accent/20 text-accent' : 'text-muted hover:text-foreground'}`}
                >
                  <svg className="w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex-1 py-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-accent/20 text-accent' : 'text-muted hover:text-foreground'}`}
                >
                  <svg className="w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>

              {/* Results Count */}
              <div className="flex items-center justify-center px-4 py-3 bg-gradient-to-r from-accent/10 to-accent-2/10 border border-accent/20 rounded-xl">
                <span className="text-accent font-bold text-lg">{filteredCompanies.length}</span>
                <span className="text-muted ml-2 text-sm">companies</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Companies Grid/List */}
        {filteredCompanies.length > 0 ? (
          <motion.div
            className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-6'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {filteredCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={`/companies/${company.id}`}
                  className={`glass-panel rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-300 group block ${
                    viewMode === 'list' ? 'flex flex-col md:flex-row' : ''
                  }`}
                >
                  {/* Cover Image */}
                  <div className={`relative bg-gradient-to-br from-accent/10 to-accent-2/10 overflow-hidden ${
                    viewMode === 'list' ? 'md:w-64 h-48 md:h-auto' : 'h-40'
                  }`}>
                    <img 
                      src={company.coverImage} 
                      alt="" 
                      className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
                    
                    {/* Logo */}
                    <div className={`absolute ${viewMode === 'list' ? 'bottom-4 left-4' : '-bottom-10 left-6'}`}>
                      <img 
                        src={company.logo} 
                        alt={company.nameEn} 
                        className={`rounded-xl border-4 border-primary object-cover shadow-2xl ${
                          viewMode === 'list' ? 'w-20 h-20' : 'w-20 h-20'
                        }`} 
                      />
                    </div>

                    {/* Verification Badge */}
                    <div className="absolute top-4 right-4">
                      <div className={`px-3 py-1.5 rounded-xl border text-xs font-bold backdrop-blur-md ${verificationColors[company.verificationLevel]}`}>
                        🏆 {company.verificationLevel}
                      </div>
                    </div>

                    {/* Availability Badge */}
                    <div className="absolute bottom-4 right-4">
                      <div className={`px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md ${
                        company.availability === 'Available' 
                          ? 'bg-success/20 text-success border border-success/30' 
                          : 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/30'
                      }`}>
                        {company.availability === 'Available' ? '✓ Available' : '⏳ Busy'}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-6 flex-1 ${viewMode === 'list' ? 'md:pt-6' : 'pt-14'}`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-display font-bold text-foreground text-xl mb-1 group-hover:text-accent transition-colors">
                          {company.nameEn}
                        </h3>
                        <p className="text-sm text-muted mb-2">{company.nameAr}</p>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs text-accent font-medium px-2 py-1 bg-accent/10 rounded-lg border border-accent/20">
                            {company.type}
                          </span>
                          <span className="text-xs text-muted">• Founded {company.founded}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted mb-4 line-clamp-2">{company.bio}</p>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-4 gap-2 mb-4 pb-4 border-b border-white/5">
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
                      <div className="text-center">
                        <div className="text-accent font-bold text-base">{company.reviews}</div>
                        <div className="text-[10px] text-muted uppercase">Reviews</div>
                      </div>
                    </div>

                    {/* Services Preview */}
                    <div className="mb-4">
                      <div className="text-xs text-muted mb-2 font-medium">Services:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {company.services.slice(0, 3).map(service => (
                          <span key={service} className="px-2 py-1 bg-surface/50 text-foreground border border-white/10 rounded text-xs">
                            {service}
                          </span>
                        ))}
                        {company.services.length > 3 && (
                          <span className="px-2 py-1 bg-accent/5 text-accent border border-accent/10 rounded text-xs font-medium">
                            +{company.services.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="text-xs text-muted mb-2 font-medium">Tech Stack:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {company.technologies.slice(0, 5).map(tech => (
                          <span key={tech} className="px-2 py-1 bg-accent/5 text-accent border border-accent/10 rounded text-xs font-mono-code">
                            {tech}
                          </span>
                        ))}
                        {company.technologies.length > 5 && (
                          <span className="px-2 py-1 bg-surface/50 text-muted border border-white/10 rounded text-xs">
                            +{company.technologies.length - 5}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2 text-muted">
                        <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-xs">{company.location}</span>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="text-accent font-bold text-lg">
                          ${company.hourlyRate}/hr
                        </div>
                        <div className="text-xs text-muted">
                          ${(company.projectMinBudget / 1000).toFixed(0)}K+ min
                        </div>
                      </div>
                    </div>

                    {/* Hover CTA */}
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-full py-2 text-center text-sm font-medium text-accent border border-accent/30 rounded-xl bg-accent/5 group-hover:bg-accent/10 transition-all">
                        View Company Profile →
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="glass-panel rounded-2xl p-16 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-6xl mb-6">🔍</div>
            <p className="text-foreground font-semibold text-xl mb-2">No companies found</p>
            <p className="text-muted mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedType('all');
                setSelectedLocation('all');
              }}
              className="px-6 py-3 bg-accent/10 text-accent border border-accent/20 rounded-xl hover:bg-accent/20 transition-all font-medium"
            >
              Clear All Filters
            </button>
          </motion.div>
        )}
      </div>

      <Footer />
    </main>
  );
}
