import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Bot, 
  TrendingUp, 
  ShieldCheck, 
  Flame, 
  Zap, 
  Activity, 
  Sparkles, 
  Layers, 
  DollarSign, 
  BarChart3,
  CheckCircle2
} from 'lucide-react';

interface DigitalTwinGraphicProps {
  onSimulateClick?: () => void;
}

export const DigitalTwinGraphic: React.FC<DigitalTwinGraphicProps> = ({ onSimulateClick }) => {
  const [activeNode, setActiveNode] = useState<'financial' | 'risk' | 'growth' | 'investor'>('financial');
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col items-center justify-center p-2">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/20 via-purple-400/10 to-cyan-400/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>

      {/* Main Glass Digital Twin Hub Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="glass relative w-full p-6 md:p-8 rounded-3xl border border-slate-200 shadow-xl overflow-hidden bg-white/95 backdrop-blur-xl"
      >
        {/* Smooth Animated Ambient Glow inside card */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 bg-gradient-to-tr from-blue-100/40 via-purple-50/30 to-indigo-100/40 rounded-3xl pointer-events-none"
        />

        {/* Top Digital Twin Telemetry Status Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-md shadow-blue-500/20">
              <Bot className="h-5 w-5 text-white animate-pulse" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">TWIN-ID: #ST-9482</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                  REALTIME SYNCD
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Autonomous Predictive Simulation Node</p>
            </div>
          </div>

          <div className="text-right font-mono">
            <span className="text-[10px] text-slate-500 uppercase block font-bold">CONFIDENCE</span>
            <span className="text-sm font-extrabold text-blue-600">99.4%</span>
          </div>
        </div>

        {/* Center Node Hologram Core */}
        <div className="relative z-10 my-4 flex flex-col items-center justify-center">
          
          {/* Pulsing Concentric Rings */}
          <div className="relative flex items-center justify-center h-48 w-48 my-2">
            
            {/* Outer Spinning Orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-blue-300"
            ></motion.div>

            {/* Inner Counter-Spinning Orbit */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-4 rounded-full border border-purple-300 border-t-blue-600"
            ></motion.div>

            {/* Core Orb Center */}
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex flex-col items-center justify-center h-28 w-28 rounded-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-500 shadow-lg shadow-blue-500/20 cursor-pointer group"
              onClick={onSimulateClick}
            >
              <Sparkles className="h-6 w-6 text-purple-600 group-hover:scale-125 transition-transform" />
              <span className="text-[10px] font-mono uppercase text-blue-800 mt-1 font-bold">TWIN HEALTH</span>
              <span className="text-xl font-black font-mono text-slate-900">94/100</span>
            </motion.div>

            {/* Floating Satellite Nodes */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setActiveNode('financial')}
              className={`absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold flex items-center gap-1.5 backdrop-blur-md shadow-md transition-all ${
                activeNode === 'financial'
                  ? 'bg-blue-600 text-white border-blue-700 shadow-blue-500/30'
                  : 'bg-white text-blue-700 border-blue-200'
              }`}
            >
              <DollarSign className="h-3 w-3" /> $3.4M ARR
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setActiveNode('risk')}
              className={`absolute top-1/2 -right-6 -translate-y-1/2 px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold flex items-center gap-1.5 backdrop-blur-md shadow-md transition-all ${
                activeNode === 'risk'
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-emerald-500/30'
                  : 'bg-white text-emerald-700 border-emerald-200'
              }`}
            >
              <ShieldCheck className="h-3 w-3" /> LOW RISK
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setActiveNode('growth')}
              className={`absolute -bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold flex items-center gap-1.5 backdrop-blur-md shadow-md transition-all ${
                activeNode === 'growth'
                  ? 'bg-purple-600 text-white border-purple-700 shadow-purple-500/30'
                  : 'bg-white text-purple-700 border-purple-200'
              }`}
            >
              <TrendingUp className="h-3 w-3" /> 18m RUNWAY
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setActiveNode('investor')}
              className={`absolute top-1/2 -left-6 -translate-y-1/2 px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold flex items-center gap-1.5 backdrop-blur-md shadow-md transition-all ${
                activeNode === 'investor'
                  ? 'bg-cyan-600 text-white border-cyan-700 shadow-cyan-500/30'
                  : 'bg-white text-cyan-700 border-cyan-200'
              }`}
            >
              <BarChart3 className="h-3 w-3" /> SERIES A FIT
            </motion.button>

          </div>
        </div>

        {/* Dynamic Telemetry Detail Panel based on Active Satellite Node */}
        <div className="relative z-10 mt-4 rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-xs">
          {activeNode === 'financial' && (
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-blue-600 font-bold flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5" /> REVENUE TELEMETRY
                </div>
                <p className="text-slate-600 text-[11px] mt-0.5">MoM Growth: +18.4% • Gross Margin: 82%</p>
              </div>
              <span className="font-mono text-emerald-600 font-extrabold text-sm">$283k MRR</span>
            </div>
          )}

          {activeNode === 'risk' && (
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-emerald-600 font-bold flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" /> AI STRESS TEST SHIELD
                </div>
                <p className="text-slate-600 text-[11px] mt-0.5">100 Monte Carlo Trials Run • Churn Volatility: 1.2%</p>
              </div>
              <span className="font-mono text-emerald-700 font-extrabold text-sm">SAFE ZONE</span>
            </div>
          )}

          {activeNode === 'growth' && (
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-purple-600 font-bold flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-amber-500" /> CAPITAL RUNWAY
                </div>
                <p className="text-slate-600 text-[11px] mt-0.5">Monthly Burn: $65k/mo • Net Cash: $1.17M</p>
              </div>
              <span className="font-mono text-amber-600 font-extrabold text-sm">18 MONTHS</span>
            </div>
          )}

          {activeNode === 'investor' && (
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-cyan-700 font-bold flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-blue-600" /> INVESTOR READINESS
                </div>
                <p className="text-slate-600 text-[11px] mt-0.5">Target Valuation: $18.5M • 14 VC Matches Found</p>
              </div>
              <span className="font-mono text-blue-700 font-extrabold text-sm">SCORE: 88/100</span>
            </div>
          )}
        </div>

        {/* Bottom Interactive Simulation Trigger Button */}
        <div className="relative z-10 mt-4 text-center">
          <button
            onClick={onSimulateClick}
            className="w-full group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-3 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.01] transition-all"
          >
            <Zap className="h-4 w-4 fill-white group-hover:rotate-12 transition-transform" />
            <span>RUN STRATEGIC DECISION SIMULATION NOW</span>
          </button>
        </div>

      </motion.div>
    </div>
  );
};
