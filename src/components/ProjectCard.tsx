'use client';

import React from 'react';

interface ProjectCardProps {
  title: string;
  tech: string[];
  value: number;
  index?: number;
}

// Generate a beautiful gradient based on project title
function getProjectGradient(title: string) {
  const gradients = [
    'from-violet-500/20 via-purple-500/20 to-pink-500/20',
    'from-cyan-500/20 via-blue-500/20 to-indigo-500/20',
    'from-emerald-500/20 via-teal-500/20 to-cyan-500/20',
    'from-orange-500/20 via-red-500/20 to-pink-500/20',
    'from-yellow-500/20 via-orange-500/20 to-red-500/20',
    'from-blue-500/20 via-cyan-500/20 to-teal-500/20',
    'from-purple-500/20 via-pink-500/20 to-rose-500/20',
    'from-indigo-500/20 via-purple-500/20 to-pink-500/20',
  ];
  const hash = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return gradients[hash % gradients.length];
}

// Generate project icon based on keywords
function getProjectIcon(title: string) {
  const t = title.toLowerCase();
  if (t.includes('e-commerce') || t.includes('shop') || t.includes('store')) return '🛒';
  if (t.includes('dashboard') || t.includes('analytics')) return '📊';
  if (t.includes('healthcare') || t.includes('medical') || t.includes('health')) return '🏥';
  if (t.includes('logistics') || t.includes('delivery') || t.includes('shipping')) return '🚚';
  if (t.includes('payment') || t.includes('banking') || t.includes('finance')) return '💳';
  if (t.includes('chat') || t.includes('messaging') || t.includes('social')) return '💬';
  if (t.includes('api') || t.includes('backend') || t.includes('system')) return '⚙️';
  if (t.includes('mobile') || t.includes('app')) return '📱';
  if (t.includes('ai') || t.includes('ml') || t.includes('nlp')) return '🤖';
  if (t.includes('game') || t.includes('gaming')) return '🎮';
  if (t.includes('education') || t.includes('learning')) return '📚';
  if (t.includes('booking') || t.includes('reservation')) return '📅';
  if (t.includes('security') || t.includes('auth')) return '🔐';
  if (t.includes('video') || t.includes('streaming')) return '🎥';
  if (t.includes('iot') || t.includes('smart')) return '🌐';
  return '💼';
}

export default function ProjectCard({ title, tech, value, index = 0 }: ProjectCardProps) {
  const gradient = getProjectGradient(title);
  const icon = getProjectIcon(title);

  return (
    <div
      className="group relative glass-panel rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-400 hover:shadow-[0_0_40px_rgba(0,212,255,0.12)] hover:-translate-y-2"
      style={{ 
        opacity: 0,
        animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`
      }}
    >
      {/* Project Image/Gradient Header */}
      <div className={`relative h-40 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} />
        </div>
        
        {/* Icon */}
        <div className="relative z-10 text-7xl group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>

        {/* Value Badge */}
        <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/20">
          <span className="text-white font-bold text-sm font-mono-code">
            ${(value / 1000).toFixed(0)}K
          </span>
        </div>

        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Project Title */}
        <h3 className="font-display font-semibold text-foreground text-base mb-3 line-clamp-2 group-hover:text-accent transition-colors leading-snug">
          {title}
        </h3>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5">
          {tech.slice(0, 4).map((technology, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 bg-surface/60 border border-white/10 rounded-lg text-xs text-muted group-hover:border-accent/20 group-hover:text-accent/80 transition-all"
            >
              {technology}
            </span>
          ))}
          {tech.length > 4 && (
            <span className="px-2.5 py-1 bg-surface/60 border border-white/10 rounded-lg text-xs text-muted/60">
              +{tech.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Bottom gradient glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

// Add keyframes for animation
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  if (!document.head.querySelector('style[data-project-card]')) {
    style.setAttribute('data-project-card', 'true');
    document.head.appendChild(style);
  }
}
