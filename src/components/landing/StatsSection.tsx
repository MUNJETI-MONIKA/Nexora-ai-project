import React from 'react';
import { motion } from 'motion/react';
import { Rocket, Building2, DollarSign, Brain, ShieldCheck } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      id: 'startups',
      label: 'Startups Simulated',
      value: '14,200+',
      subtext: 'Across SaaS, FinTech, AI & Climate',
      icon: Rocket,
      accent: 'text-blue-600',
      border: 'border-blue-200 shadow-xs'
    },
    {
      id: 'investors',
      label: 'Investors Connected',
      value: '850+ VCs',
      subtext: 'Tier-1 Funds, Angels & Family Offices',
      icon: Building2,
      accent: 'text-purple-600',
      border: 'border-purple-200 shadow-xs'
    },
    {
      id: 'funding',
      label: 'Funding Analysed',
      value: '$4.2B+',
      subtext: 'Financial telemetry & cap tables',
      icon: DollarSign,
      accent: 'text-emerald-600',
      border: 'border-emerald-200 shadow-xs'
    },
    {
      id: 'ai',
      label: 'AI Predictions',
      value: '99.4%',
      subtext: 'Predictive baseline model accuracy',
      icon: Brain,
      accent: 'text-cyan-600',
      border: 'border-cyan-200 shadow-xs'
    }
  ];

  return (
    <section className="relative py-16 px-4 lg:px-8 bg-white border-y border-slate-200">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass p-6 rounded-3xl border ${stat.border} bg-slate-50/50 hover:bg-white transition-all relative overflow-hidden group hover:shadow-md`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-2xl bg-white border border-slate-200 ${stat.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">STAT // 0{idx + 1}</span>
                </div>

                <div className={`text-3xl sm:text-4xl font-black font-mono tracking-tight text-slate-900 ${stat.accent} group-hover:scale-105 transition-transform origin-left`}>
                  {stat.value}
                </div>

                <div className="mt-2 text-sm font-bold text-slate-900">
                  {stat.label}
                </div>

                <p className="mt-1 text-xs text-slate-600">
                  {stat.subtext}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
