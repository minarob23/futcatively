'use client';

import React from 'react';
import ProjectCard from './ProjectCard';

interface Project {
  title: string;
  tech: string[];
  value: number;
}

interface ProjectsGridProps {
  projects: Project[];
  title?: string;
  description?: string;
}

export default function ProjectsGrid({ 
  projects, 
  title = "Featured Projects",
  description = "Portfolio highlights showcasing real work and verified earnings"
}: ProjectsGridProps) {
  if (!projects || projects.length === 0) {
    return (
      <div className="glass-panel rounded-2xl p-12 text-center border border-white/8">
        <div className="text-6xl mb-4 opacity-50">📂</div>
        <p className="text-foreground font-display text-lg mb-1">No projects to display</p>
        <p className="text-muted text-sm">This developer hasn't added any portfolio projects yet</p>
      </div>
    );
  }

  const totalValue = projects.reduce((sum, project) => sum + project.value, 0);
  const avgValue = totalValue / projects.length;

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="glass-panel rounded-2xl p-6 border border-white/8">
        <div className="flex items-start justify-between flex-wrap gap-6">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-cyan-400/20 border border-accent/30 flex items-center justify-center text-xl">
                💼
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                {title}
              </h2>
            </div>
            <p className="text-muted max-w-2xl leading-relaxed">
              {description}
            </p>
          </div>
          
          {/* Stats */}
          <div className="flex gap-3 flex-wrap">
            <div className="glass-panel-subtle rounded-xl px-5 py-3 border border-accent/20 min-w-[100px]">
              <div className="text-accent font-display font-bold text-2xl">
                {projects.length}
              </div>
              <div className="text-muted text-xs mt-0.5">Projects</div>
            </div>
            <div className="glass-panel-subtle rounded-xl px-5 py-3 border border-violet-400/20 min-w-[100px]">
              <div className="text-violet-300 font-display font-bold text-2xl">
                ${(totalValue / 1000).toFixed(0)}K
              </div>
              <div className="text-muted text-xs mt-0.5">Total Value</div>
            </div>
            <div className="glass-panel-subtle rounded-xl px-5 py-3 border border-emerald-400/20 min-w-[100px]">
              <div className="text-emerald-400 font-display font-bold text-2xl">
                ${(avgValue / 1000).toFixed(0)}K
              </div>
              <div className="text-muted text-xs mt-0.5">Avg Value</div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            tech={project.tech}
            value={project.value}
            index={index}
          />
        ))}
      </div>

      {/* Bottom Info */}
      {projects.length > 0 && (
        <div className="text-center pt-4">
          <p className="text-muted text-sm">
            All projects are verified with real client feedback and payment confirmation
          </p>
        </div>
      )}
    </div>
  );
}
