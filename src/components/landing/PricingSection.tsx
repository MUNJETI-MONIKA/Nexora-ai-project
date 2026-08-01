import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Zap, ShieldCheck, Building2, ArrowRight } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan?: (planId: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      id: 'seed',
      name: 'Seed Twin',
      description: 'Ideal for early-stage founders & bootstrapped startups under $500k ARR.',
      monthlyPrice: 49,
      annualPrice: 39,
      popular: false,
      badge: 'BOOTSTRAP',
      icon: Zap,
      accentColor: 'border-slate-200 shadow-sm',
      features: [
        '1 Active Digital Twin model',
        'Up to 10 Decision Simulations / mo',
        '6-Month Financial P&L Forecast',
        'Basic Cash Runway Alert Engine',
        'Standard P&L & Burn Rate Telemetry',
        'Community Support & Templates'
      ]
    },
    {
      id: 'growth',
      name: 'Growth Twin',
      description: 'For Series A/B startups & scaling teams aiming for hypergrowth.',
      monthlyPrice: 199,
      annualPrice: 159,
      popular: true,
      badge: 'MOST POPULAR',
      icon: Sparkles,
      accentColor: 'border-blue-500 shadow-xl shadow-blue-500/10 ring-2 ring-blue-500/20',
      features: [
        '3 Active Digital Twins (Multi-brand)',
        'Unlimited Strategic Decision Simulations',
        '100 Stochastic Monte Carlo Stress Tests',
        'Gemini 3.6 AI Strategy Co-Pilot',
        'Series A/B Dilution & Cap Table Builder',
        'Investor Diligence Readiness Report',
        'Priority API & Slack Board Integration'
      ]
    },
    {
      id: 'enterprise',
      name: 'VC & Portfolio Twin',
      description: 'For Venture Capital funds, Incubators, and multi-company portfolios.',
      monthlyPrice: 499,
      annualPrice: 399,
      popular: false,
      badge: 'PORTFOLIO',
      icon: Building2,
      accentColor: 'border-purple-200 shadow-sm',
      features: [
        'Unlimited Portfolio Digital Twins',
        'Centralized VC LP Portfolio Radar',
        'Custom Risk Stress-Test Parameters',
        'Dedicated Venture Partner Success Manager',
        'Custom Financial ERP & Stripe Integrations',
        'Export PDF Board Decks & Excel Models',
        'SOC2 Type II & Dedicated Private Cloud'
      ]
    }
  ];

  return (
    <section className="relative py-24 px-4 lg:px-8 bg-white">
      
      <div className="relative z-10 mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-mono text-blue-700 font-bold">
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            <span>TRANSPARENT PRICING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Invest in Precision. <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Prevent Costly Missteps.
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Choose the Nexora AI tier tailored to your startup stage. Every plan includes predictive financial modeling.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span className={`text-xs font-mono font-bold ${!isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
              MONTHLY
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-6 w-12 shrink-0 cursor-pointer rounded-full border-2 border-blue-500/40 bg-slate-100 transition-colors duration-200 ease-in-out focus:outline-none"
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-blue-600 shadow-md ring-0 transition duration-200 ease-in-out ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-mono font-bold ${isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
                ANNUAL
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                SAVE 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            const Icon = plan.icon;

            return (
              <div
                key={plan.id}
                className={`glass relative rounded-3xl p-8 border ${plan.accentColor} bg-white flex flex-col justify-between hover:scale-[1.02] transition-all`}
              >
                {/* Popular Highlight Ribbon */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-1 text-[10px] font-mono font-extrabold text-white shadow-md uppercase tracking-wider">
                    ⚡ {plan.badge}
                  </div>
                )}

                <div>
                  {/* Plan Name & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-2xl bg-slate-50 border border-slate-200 ${plan.popular ? 'text-blue-600' : 'text-slate-700'}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 min-h-[36px]">
                    {plan.description}
                  </p>

                  {/* Price Display */}
                  <div className="my-6 border-y border-slate-100 py-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black font-mono text-slate-900">${price}</span>
                      <span className="text-xs text-slate-500 font-mono">/ month</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {isAnnual ? 'Billed annually ($' + price * 12 + '/yr)' : 'Billed monthly'}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-8">
                    <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider block font-bold">
                      INCLUDED CAPABILITIES
                    </span>
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 text-xs text-slate-700 font-medium">
                        <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onSelectPlan?.(plan.id)}
                  className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-blue-500/20 hover:shadow-lg'
                      : 'bg-slate-50 text-slate-800 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span>START 14-DAY FREE TRIAL</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
