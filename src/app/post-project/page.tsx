'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const projectTypes = ['Fixed Price', 'Milestone-based', 'Hourly'];
const verificationLevels = ['Bronze', 'Silver', 'Gold', 'Platinum'];
const popularSkills = [
  'React', 'Node.js', 'Python', 'TypeScript', 'Next.js', 'Vue.js',
  'Angular', 'Django', 'Flask', 'Express', 'MongoDB', 'PostgreSQL',
  'AWS', 'Docker', 'Kubernetes', 'GraphQL', 'REST API', 'Mobile Development',
  'UI/UX Design', 'DevOps', 'Machine Learning', 'Data Science'
];

export default function PostProjectPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectType, setProjectType] = useState('Fixed Price');
  const [budgetMin, setBudgetMin] = useState('');
  const [budgetMax, setBudgetMax] = useState('');
  const [duration, setDuration] = useState('');
  const [deadline, setDeadline] = useState('');
  const [verificationRequired, setVerificationRequired] = useState('Bronze');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user && user.role !== 'client') {
      toast.error('Only clients can post projects');
      router.push('/projects');
    }
  }, [user, router]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const addCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills(prev => [...prev, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please login to post a project');
      router.push('/login');
      return;
    }

    if (!title.trim() || !description.trim() || !budgetMin || !budgetMax || !duration || !deadline || selectedSkills.length === 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (parseInt(budgetMin) > parseInt(budgetMax)) {
      toast.error('Minimum budget cannot be greater than maximum budget');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success('🎉 Project posted successfully!');
      setIsSubmitting(false);
      router.push('/dashboard/client');
    }, 1500);
  };

  if (!user) {
    return (
      <main className="min-h-screen bg-primary text-foreground flex items-center justify-center">
        <div className="noise-overlay" aria-hidden="true" />
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <p className="text-lg font-display text-foreground mb-2">Please login to post a project</p>
          <p className="text-muted text-sm">Redirecting...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-primary text-foreground">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />

      <div className="pt-28 pb-20 px-4 md:px-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel-subtle border border-accent/20 text-accent text-xs font-mono-code mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
            Post a New Project
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
            Post Your <span className="gradient-text-cyan">Project</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl">
            Connect with verified Arab developers. Fill in the details below and start receiving proposals from top talent.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-6 md:p-8 space-y-6">
          {/* Project Title */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Project Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Build a Modern E-commerce Platform"
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-muted focus:outline-none focus:border-accent/40 transition-colors"
              required
            />
          </div>

          {/* Project Description */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Project Description <span className="text-red-400">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your project in detail. Include goals, requirements, and any specific features you need..."
              rows={6}
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-muted focus:outline-none focus:border-accent/40 transition-colors resize-none"
              required
            />
            <p className="text-xs text-muted mt-1.5">{description.length} characters</p>
          </div>

          {/* Project Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Project Type <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {projectTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setProjectType(type)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                    projectType === type
                      ? 'bg-accent/20 text-accent border-accent/30'
                      : 'bg-surface/30 text-muted border-white/10 hover:border-white/20'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Minimum Budget (USD) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                value={budgetMin}
                onChange={(e) => setBudgetMin(e.target.value)}
                placeholder="e.g. 5000"
                min="0"
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-muted focus:outline-none focus:border-accent/40 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Maximum Budget (USD) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                value={budgetMax}
                onChange={(e) => setBudgetMax(e.target.value)}
                placeholder="e.g. 15000"
                min="0"
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-muted focus:outline-none focus:border-accent/40 transition-colors"
                required
              />
            </div>
          </div>

          {/* Duration & Deadline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Estimated Duration <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 3-4 months"
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-muted focus:outline-none focus:border-accent/40 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Application Deadline <span className="text-red-400">*</span>
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-muted focus:outline-none focus:border-accent/40 transition-colors"
                required
              />
            </div>
          </div>

          {/* Verification Level Required */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Minimum Developer Verification Level <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {verificationLevels.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setVerificationRequired(level)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                    verificationRequired === level
                      ? 'bg-accent/20 text-accent border-accent/30'
                      : 'bg-surface/30 text-muted border-white/10 hover:border-white/20'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Required Skills */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Required Skills <span className="text-red-400">*</span>
            </label>
            
            {/* Selected Skills */}
            {selectedSkills.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent/20 text-accent border border-accent/30 rounded-lg text-sm"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className="hover:text-red-400 transition-colors"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Popular Skills */}
            <div className="flex flex-wrap gap-2 mb-3">
              {popularSkills.filter(s => !selectedSkills.includes(s)).slice(0, 12).map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className="px-3 py-1.5 bg-surface/30 text-muted border border-white/10 rounded-lg text-sm hover:border-accent/30 hover:text-accent transition-all"
                >
                  + {skill}
                </button>
              ))}
            </div>

            {/* Custom Skill Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSkill())}
                placeholder="Add custom skill..."
                className="flex-1 bg-surface/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-accent/40 transition-colors"
              />
              <button
                type="button"
                onClick={addCustomSkill}
                className="px-4 py-2.5 bg-accent/10 text-accent border border-accent/20 rounded-xl text-sm font-medium hover:bg-accent/20 transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 sm:flex-none px-6 py-3 border border-white/10 rounded-xl text-foreground hover:border-white/20 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 sm:flex-auto px-8 py-3 bg-gradient-to-r from-accent to-cyan-400 text-primary font-bold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Posting...' : '🚀 Post Project'}
            </button>
          </div>
        </form>
      </div>

      <Footer />
    </main>
  );
}
