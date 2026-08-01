import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  ShieldAlert, 
  TrendingUp, 
  Users2, 
  Activity, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  BarChart3,
  Flame,
  BrainCircuit,
  Sliders
} from 'lucide-react';

interface FeaturesSectionProps {
  onSelectFeature?: (featureId: string) => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onSelectFeature }) => {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);

  const features = [
    {
      id: 'simulation',
      title: 'Startup Simulation',
      tagline: 'Test high-stakes decisions before committing cash',
      icon: Zap,
      accentColor: 'text-blue-600',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200 font-bold',
      glow: 'shadow-md shadow-blue-500/10',
      description: 'Model hiring engineering teams, doubling marketing budgets, entering international markets, or raising prices by 30%. View instant 12-month predictive P&L projections.',
      bullets: [
        'Multi-scenario decision stacking (Hiring + Price Hike + Expansion)',
        'Real-time P&L impact on ARR, cash runway, and burn rate',
        'Automated board-ready trade-off comparison metrics'
      ],
      previewStats: [
        { label: 'ARR Impact', value: '+$1.12M', color: 'text-emerald-600 font-bold' },
        { label: 'Runway Delta', value: '-2.1 Months', color: 'text-amber-600 font-bold' },
        { label: 'Payback Speed', value: '7.4 Months', color: 'text-blue-600 font-bold' }
      ]
    },
    {
      id: 'risk',
      title: 'AI Risk Prediction',
      tagline: 'Spot cash-out traps 6 months before they happen',
      icon: ShieldAlert,
      accentColor: 'text-emerald-600',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-bold',
      glow: 'shadow-md shadow-emerald-500/10',
      description: 'Run 100 stochastic Monte Carlo simulation trials analyzing market volatility, delayed sales cycles, higher churn, and delayed fundraising to quantify ruin risk.',
      bullets: [
        '100 Monte Carlo stochastic distribution trials',
        'Automated early-warning alerts for runway collapse',
        'Sensitivities analysis on churn rate & CAC multipliers'
      ],
      previewStats: [
        { label: '95% Value at Risk', value: 'Safe ($840k)', color: 'text-emerald-600 font-bold' },
        { label: 'Prob. of Cashout', value: '2.1% (Low)', color: 'text-blue-600 font-bold' },
        { label: 'Worst-Case Runway', value: '11.8 Months', color: 'text-amber-600 font-bold' }
      ]
    },
    {
      id: 'forecast',
      title: 'Funding Forecast',
      tagline: 'Precise dilution & cap-table valuation modeling',
      icon: TrendingUp,
      accentColor: 'text-purple-600',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200 font-bold',
      glow: 'shadow-md shadow-purple-500/10',
      description: 'Model Series A or Series B round sizes, post-money valuation targets, option pool expansions, and founder dilution percentages before entering VC pitch meetings.',
      bullets: [
        'Pre & Post-money valuation calculator using current growth rates',
        'Pro-rata allocation & option pool refresh modeling',
        'Runway extension strategy optimizer'
      ],
      previewStats: [
        { label: 'Est. Valuation', value: '$18.50M', color: 'text-purple-600 font-bold' },
        { label: 'Dilution %', value: '14.8%', color: 'text-blue-600 font-bold' },
        { label: 'Fresh Runway', value: '+24 Months', color: 'text-emerald-600 font-bold' }
      ]
    },
    {
      id: 'matching',
      title: 'Investor Matching',
      tagline: 'AI-driven VC compatibility & diligence score',
      icon: Users2,
      accentColor: 'text-blue-600',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200 font-bold',
      glow: 'shadow-md shadow-blue-500/10',
      description: 'Evaluate your startup metrics against 850+ tier-1 venture fund criteria. Generate instant investor-ready diligence reports and term sheet benchmark analyses.',
      bullets: [
        'Match with VCs seeking your exact ARR, growth rate & sector',
        'Automated red-flag audit before opening your data room',
        'Series A/B benchmark comparison across top portfolio benchmarks'
      ],
      previewStats: [
        { label: 'Diligence Score', value: '88/100', color: 'text-blue-600 font-bold' },
        { label: 'Tier-1 VC Fit', value: '14 Matches', color: 'text-purple-600 font-bold' },
        { label: 'Term Sheet Est', value: '$3.5M Round', color: 'text-emerald-600 font-bold' }
      ]
    },
    {
      id: 'health',
      title: 'Business Health Score',
      tagline: '360° real-time telemetry & executive health index',
      icon: Activity,
      accentColor: 'text-amber-600',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200 font-bold',
      glow: 'shadow-md shadow-amber-500/10',
      description: 'Monitor LTV:CAC ratio, Magic Number, Net Revenue Retention (NRR), Rule of 40, and Burn Multiple in a unified, live digital twin executive dashboard.',
      bullets: [
        'Unified SaaS Health Index compiled from 12 key financial ratios',
        'Continuous Gemini AI strategy auditing & board recommendations',
        'Real-time anomaly detection for churn spikes & CAC inflation'
      ],
      previewStats: [
        { label: 'Twin Health Index', value: '94/100', color: 'text-amber-600 font-bold' },
        { label: 'LTV : CAC', value: '4.8x', color: 'text-emerald-600 font-bold' },
        { label: 'Rule of 40', value: '+42.1%', color: 'text-blue-600 font-bold' }
      ]
    }
  ];

  const currentFeature = features[activeFeatureIndex];

  return (
    <section className="relative py-24 px-4 lg:px-8 bg-slate-50/70 overflow-hidden">
      
      {/* Background Decorative Gradient Orbs */}
      <div className="aurora bg-blue-300/20 top-1/2 left-0"></div>
      <div className="aurora bg-purple-300/20 bottom-10 right-10"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-mono text-blue-700 font-bold">
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            <span>CORE CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Designed for Founders Who Test <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Before They Execute
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Every feature is built around the Nexora AI platform paradigm: simulating future financial trajectories, identifying vulnerabilities, and optimizing capital deployment.
          </p>
        </div>

        {/* Feature Navigation Bar Cards */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {features.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeFeatureIndex;
            return (
              <button
                key={item.id}
                onClick={() => setActiveFeatureIndex(idx)}
                className={`glass p-4 rounded-2xl text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-white border-blue-500 shadow-md scale-[1.02]'
                    : 'bg-white/80 border-slate-200 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-xl ${isActive ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${item.badgeColor}`}>
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <h3 className={`text-xs font-bold font-mono ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5">{item.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Featured Deep-Dive Showcase Card */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFeature.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="glass p-6 sm:p-10 rounded-3xl border border-slate-200 bg-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              
              {/* Left Column: Feature Details */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl bg-slate-50 border border-slate-200 ${currentFeature.accentColor}`}>
                    <currentFeature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <span className={`text-xs font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${currentFeature.badgeColor}`}>
                      {currentFeature.title}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                      {currentFeature.tagline}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {currentFeature.description}
                </p>

                <div className="space-y-3 pt-2">
                  {currentFeature.bullets.map((bullet, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <button 
                    onClick={() => onSelectFeature?.(currentFeature.id)}
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-blue-700 transition-all cursor-pointer"
                  >
                    <span>EXPLORE {currentFeature.title.toUpperCase()}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Live Mock Telemetry Preview */}
              <div className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs font-mono text-slate-500 font-bold">
                  <span className="flex items-center gap-2 text-blue-600">
                    <BrainCircuit className="h-4 w-4" /> LIVE TELEMETRY PREVIEW
                  </span>
                  <span>CONFIDENCE: 99%</span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {currentFeature.previewStats.map((stat, i) => (
                    <div key={i} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                      <span className="text-xs text-slate-600 font-mono font-medium">{stat.label}</span>
                      <span className={`text-sm font-bold font-mono ${stat.color}`}>{stat.value}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 text-[10px] font-mono text-blue-800 text-center bg-blue-50 border border-blue-200 rounded-lg p-2.5 font-bold">
                  ⚡ Autonomous twin updates continuously with historical financial logs.
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
