import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Sparkles, TrendingUp, ShieldCheck, DollarSign } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 't1',
      quote: "Nexora AI revealed that scaling sales hiring by 2x in Q2 would drain our cash runway 5 months early. We adjusted pricing by 25% instead and closed our Series A with 18 months of runway intact.",
      author: 'Elena Rostova',
      role: 'Co-Founder & CEO',
      company: 'OmniFlow AI (YC W24)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      metric: 'Saved 5 Months Runway',
      metricBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    {
      id: 't2',
      quote: "As a VC partner with 32 active portfolio companies, Nexora AI gives us continuous stress-testing telemetry. We can spot churn spikes and runway risks months before board meetings.",
      author: 'Marcus Sterling',
      role: 'General Partner',
      company: 'Apex Venture Partners',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      metric: '32 Portfolio Twins Monitored',
      metricBadge: 'bg-blue-50 text-blue-700 border-blue-200'
    },
    {
      id: 't3',
      quote: "The Monte Carlo simulation features are mind-blowing. We simulated 100 macroeconomic shock trials before raising our Series B term sheet. Investors were thoroughly impressed by our diligence.",
      author: 'David Chen',
      role: 'Head of Finance & Operations',
      company: 'HyperScale Data',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      metric: 'Raised $14.5M Series B',
      metricBadge: 'bg-purple-50 text-purple-700 border-purple-200'
    }
  ];

  return (
    <section className="relative py-24 px-4 lg:px-8 bg-slate-50/70 overflow-hidden">
      
      {/* Background Aurora */}
      <div className="aurora bg-blue-300/20 top-1/3 right-10"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-mono text-blue-700 font-bold">
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            <span>FOUNDER & VC STORIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Loved by Founders, CFOs & <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Venture Capitalists
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            See how high-growth startups use Nexora AI to protect runway, stress-test decisions, and close funding rounds.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass p-8 rounded-3xl border border-slate-200 bg-white backdrop-blur-xl flex flex-col justify-between hover:border-blue-400 hover:shadow-lg transition-all shadow-sm group"
            >
              <div>
                {/* Header Rating & Metric Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border font-bold ${t.metricBadge}`}>
                    {t.metric}
                  </span>
                </div>

                {/* Quote Text */}
                <div className="relative">
                  <Quote className="absolute -top-3 -left-3 h-8 w-8 text-blue-200 rotate-180" />
                  <p className="relative z-10 text-slate-700 text-sm leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-blue-500/20"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {t.author}
                  </h4>
                  <p className="text-xs text-slate-500">{t.role}</p>
                  <p className="text-[11px] font-mono text-purple-600 font-bold">{t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
