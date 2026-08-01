import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, Sparkles, Zap, ArrowRight, Menu, X, Play, ShieldCheck } from 'lucide-react';
import { HeroSection } from './HeroSection';
import { FeaturesSection } from './FeaturesSection';
import { StatsSection } from './StatsSection';
import { TestimonialsSection } from './TestimonialsSection';
import { PricingSection } from './PricingSection';
import { FaqSection } from './FaqSection';
import { LandingFooter } from './LandingFooter';

interface LandingPageProps {
  onLaunchApp: () => void;
  onSimulateNow: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLaunchApp, onSimulateNow }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-blue-500 selection:text-white">
      
      {/* Sticky Top Glass Navbar for Landing Page */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl px-4 lg:px-8 py-3.5 shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={onLaunchApp}>
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 shadow-md shadow-blue-500/20 p-0.5">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
                <svg className="h-5 w-5 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 18V6l8 12V6" />
                  <path d="M20 18V6" />
                </svg>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-wider text-slate-900 font-sans uppercase">
                  NEXORA <span className="text-blue-600">AI</span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                  PLATFORM
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono font-bold text-slate-600">
            <button onClick={() => scrollToSection('features')} className="hover:text-blue-600 transition-colors cursor-pointer">
              FEATURES
            </button>
            <button onClick={() => scrollToSection('stats')} className="hover:text-blue-600 transition-colors cursor-pointer">
              STATISTICS
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-blue-600 transition-colors cursor-pointer">
              REVIEWS
            </button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-blue-600 transition-colors cursor-pointer">
              PRICING
            </button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-blue-600 transition-colors cursor-pointer">
              FAQ
            </button>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onSimulateNow}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              TEST SIMULATION
            </button>
            <button
              onClick={onLaunchApp}
              className="flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-blue-500/20 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Zap className="h-3.5 w-3.5 fill-white" />
              <span>LAUNCH APP PLATFORM</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 hover:text-blue-600"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3 animate-in fade-in slide-in-from-top-2">
            <button onClick={() => scrollToSection('features')} className="block w-full text-left py-2 text-xs font-mono font-bold text-slate-700 hover:text-blue-600">
              FEATURES
            </button>
            <button onClick={() => scrollToSection('stats')} className="block w-full text-left py-2 text-xs font-mono font-bold text-slate-700 hover:text-blue-600">
              STATISTICS
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left py-2 text-xs font-mono font-bold text-slate-700 hover:text-blue-600">
              TESTIMONIALS
            </button>
            <button onClick={() => scrollToSection('pricing')} className="block w-full text-left py-2 text-xs font-mono font-bold text-slate-700 hover:text-blue-600">
              PRICING
            </button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-left py-2 text-xs font-mono font-bold text-slate-700 hover:text-blue-600">
              FAQ
            </button>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <button
                onClick={onLaunchApp}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-bold text-white shadow-md"
              >
                <Zap className="h-4 w-4" />
                LAUNCH APP PLATFORM
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Landing Sections */}
      <main>
        <HeroSection onLaunchApp={onLaunchApp} onSimulateNow={onSimulateNow} />

        <div id="features">
          <FeaturesSection onSelectFeature={() => onSimulateNow()} />
        </div>

        <div id="stats">
          <StatsSection />
        </div>

        <div id="testimonials">
          <TestimonialsSection />
        </div>

        <div id="pricing">
          <PricingSection onSelectPlan={() => onLaunchApp()} />
        </div>

        <div id="faq">
          <FaqSection />
        </div>
      </main>

      {/* Footer */}
      <LandingFooter onLaunchApp={onLaunchApp} />

    </div>
  );
};
