'use client';

import React from 'react';
import AppWrapper from '@/components/AppWrapper';
import Footer from '@/components/Footer';
import VideoHeroSection from './components/VideoHeroSection';
import BelowHeroSection from './components/BelowHeroSection';
import WhyUsSection from './components/WhyUsSection';
import QualityToolsSection from './components/QualityToolsSection';
import BrowseCompaniesSection from './components/BrowseCompaniesSection';
import RevenueModelSection from './components/RevenueModelSection';
import TestimonialsSection from './components/TestimonialsSection';
import CtaSection from './components/CtaSection';

export default function Homepage() {
  return (
    <AppWrapper>
      <main className="min-h-screen text-foreground" style={{ background: '#080E14' }}>
        {/* Noise Texture Overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Video Hero — includes built-in liquid-glass nav */}
        <VideoHeroSection />

        {/* Below-hero: image divider → tech marquee → code block */}
        <BelowHeroSection />

        {/* Why Futcatively — Competitive Differentiation */}
        <WhyUsSection />

        {/* Developer Quality Tools */}
        <QualityToolsSection />

        {/* Browse Companies Section */}
        <BrowseCompaniesSection />

        {/* Revenue Model / Pricing */}
        <RevenueModelSection />

        {/* Testimonials + Social Proof */}
        <TestimonialsSection />

        {/* Hard CTA — Early Access */}
        <CtaSection />

        {/* Footer */}
        <Footer />
      </main>
    </AppWrapper>
  );
}