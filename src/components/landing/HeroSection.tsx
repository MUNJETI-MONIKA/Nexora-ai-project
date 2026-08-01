import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Play, Shield, Bot, CheckCircle2, Zap } from 'lucide-react';
import { FloatingParticles } from './FloatingParticles';
import { DigitalTwinGraphic } from './DigitalTwinGraphic';

interface HeroSectionProps {
  onLaunchApp: () => void;
  onSimulateNow: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onLaunchApp, onSimulateNow }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 lg:px-8 overflow-hidden bg-white">
      
      {/* Background Animated Floating Particles Canvas */}
      <FloatingParticles />

      {/* Smooth Animated Background Gradient Light Waves */}
      <motion.div
        animate={{
          x: [-40, 50, -40],
          y: [-30, 40, -30],
          scale: [1, 1.25, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-blue-300/30 via-indigo-200/20 to-purple-300/30 blur-3xl pointer-events-none"
      />

      <motion.div
        animate={{
          x: [40, -50, 40],
          y: [30, -30, 30],
          scale: [1, 1.2, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/3 right-10 w-[450px] h-[450px] rounded-full bg-gradient-to-br from-purple-300/25 via-pink-200/20 to-cyan-300/25 blur-3xl pointer-events-none"
      />

      <motion.div
        animate={{
          x: [-30, 30, -30],
          y: [20, -40, 20],
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-10 left-1/3 w-[550px] h-[500px] rounded-full bg-gradient-to-r from-cyan-300/25 via-blue-200/20 to-indigo-300/25 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Headlines, Value Proposition & CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left"
        >
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1.5 text-xs font-mono font-bold text-blue-700 shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            <span>NEXORA AI — STARTUP INTELLIGENCE PLATFORM</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
            Predict Your Startup's Future <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
              Before You Build It.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
            Nexora AI creates an intelligent digital twin of your startup to simulate growth, forecast financial outcomes, identify risks, evaluate funding readiness, and optimize business strategies using advanced artificial intelligence.
          </p>

          {/* Key Bullet Highlights */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono text-slate-700 pt-1 font-semibold">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              <span>100 Monte Carlo Risk Simulations</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Nexora Intelligence Engine</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-purple-600" />
              <span>Funding & Valuation Readiness</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={onLaunchApp}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 hover:scale-105 transition-all cursor-pointer"
            >
              <span>Start Simulation</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              onClick={onSimulateNow}
              className="w-full sm:w-auto bg-slate-50 border border-slate-200 flex items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-sm font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-all shadow-2xs cursor-pointer"
            >
              <Play className="h-4 w-4 text-purple-600 fill-purple-600" />
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Trust Social Proof Bar */}
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-4 text-xs text-slate-600 justify-center lg:justify-start">
            <div className="flex -space-x-2">
              <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" alt="CEO Avatar" />
              <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" alt="Founder Avatar" />
              <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" alt="Investor Avatar" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Trusted by founders backed by Sequoia, YC & Accel</p>
              <p className="text-[11px] text-slate-500">$4.2B+ ARR financial telemetry simulated across 14,200+ runs</p>
            </div>
          </div>

        </motion.div>

        {/* Right Column: Digital Twin Interactive Animation Graphic */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center"
        >
          <DigitalTwinGraphic onSimulateClick={onSimulateNow} />
        </motion.div>

      </div>
    </section>
  );
};
