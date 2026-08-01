import React, { useState } from 'react';
import { Bot, Send, ShieldCheck, Sparkles, CheckCircle2, Github, Twitter, Linkedin } from 'lucide-react';

interface LandingFooterProps {
  onLaunchApp: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({ onLaunchApp }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-white border-t border-slate-200 pt-16 pb-12 px-4 lg:px-8 text-slate-600 text-xs">
      
      <div className="mx-auto max-w-7xl">
        
        {/* Top Newsletter & Banner Grid */}
        <div className="glass p-8 rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50/50 via-slate-50 to-purple-50/50 mb-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-md">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-mono text-blue-700 font-bold">
              <Sparkles className="h-3.5 w-3.5 text-purple-600" />
              <span>STAY AHEAD OF CAPITAL RUNWAY RISKS</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Get Strategic Simulation Insights in Your Inbox
            </h3>
            <p className="text-xs text-slate-600 max-w-lg">
              Weekly SaaS valuation multiples, burn rate benchmarks, and AI decision frameworks delivered to 24,000+ founders & CFOs.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5">
            {subscribed ? (
              <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono text-xs font-bold">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>SUBSCRIBED! YOU'RE IN THE SIMULATION LOOP.</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  placeholder="Enter your executive email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full sm:w-72 px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 font-sans text-xs shadow-2xs"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white hover:bg-blue-700 transition-all shrink-0 cursor-pointer shadow-md shadow-blue-500/20"
                >
                  <span>SUBSCRIBE</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </form>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-200">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 shadow-md shadow-blue-500/20 p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
                  <svg className="h-5 w-5 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 18V6l8 12V6" />
                    <path d="M20 18V6" />
                  </svg>
                </div>
              </div>
              <h2 className="text-base font-black text-slate-900 font-sans tracking-wider uppercase">
                NEXORA <span className="text-blue-600">AI</span>
              </h2>
            </div>

            <p className="text-xs text-slate-600 max-w-sm leading-relaxed font-normal">
              Nexora AI is an AI-powered startup intelligence platform that creates a Digital Twin of a startup, allowing founders to simulate business decisions, predict financial outcomes, and assess funding readiness.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button 
                onClick={onLaunchApp}
                className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 font-mono text-[11px] font-bold hover:bg-blue-100 transition-all cursor-pointer"
              >
                LAUNCH NEXORA PLATFORM →
              </button>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase font-bold text-slate-900 tracking-wider">PRODUCT</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={onLaunchApp} className="hover:text-blue-600 transition-colors text-slate-600 font-medium">Nexora Intelligence Engine</button></li>
              <li><button onClick={onLaunchApp} className="hover:text-blue-600 transition-colors text-slate-600 font-medium">100 Monte Carlo Risk Simulations</button></li>
              <li><button onClick={onLaunchApp} className="hover:text-blue-600 transition-colors text-slate-600 font-medium">Gemini Strategy Co-Pilot</button></li>
              <li><button onClick={onLaunchApp} className="hover:text-blue-600 transition-colors text-slate-600 font-medium">Series A Dilution Calculator</button></li>
              <li><button onClick={onLaunchApp} className="hover:text-blue-600 transition-colors text-slate-600 font-medium">Investor Readiness Hub</button></li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase font-bold text-slate-900 tracking-wider">SOLUTIONS</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-slate-600 font-medium">For Seed & Series A Founders</span></li>
              <li><span className="text-slate-600 font-medium">For Venture Capital LPs</span></li>
              <li><span className="text-slate-600 font-medium">For Fractional CFOs</span></li>
              <li><span className="text-slate-600 font-medium">Accelerators & Incubators</span></li>
              <li><span className="text-slate-600 font-medium">Board Deck Telemetry</span></li>
            </ul>
          </div>

          {/* Security & Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase font-bold text-slate-900 tracking-wider">SECURITY & TRUST</h4>
            <div className="space-y-2 text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-2 text-slate-700">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>SOC2 Type II Certified</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                <span>AES-256 Bank Encryption</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0" />
                <span>Zero Model Data Training</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Live Telemetry Indicator */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-blue-600 font-bold">
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
              NODES CONNECTED: 14,202
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-emerald-600 font-bold">STATUS: ALL SYSTEMS OPERATIONAL</span>
          </div>

          <div>
            © {new Date().getFullYear()} Nexora AI Inc. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
};
