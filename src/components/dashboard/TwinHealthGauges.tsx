import React from 'react';
import { DigitalTwin } from '../../types/twin';
import { 
  TrendingUp, 
  Flame, 
  DollarSign, 
  Users, 
  ShieldAlert, 
  Award, 
  BarChart3, 
  Clock, 
  Zap,
  Target,
  Sparkles,
  Activity,
  Lightbulb,
  Globe2,
  TrendingDown,
  ShieldCheck
} from 'lucide-react';

interface TwinHealthGaugesProps {
  twin: DigitalTwin;
  onOpenSimulator: () => void;
}

export const TwinHealthGauges: React.FC<TwinHealthGaugesProps> = ({ twin, onOpenSimulator }) => {
  // Calculated Scores & Projections
  const businessHealthScore = twin.healthScore || 88;
  const fundingScore = twin.investorReadinessScore || 92;
  const innovationScore = Math.min(99, Math.round((twin.grossMargin * 0.6) + (twin.arrGrowthMoM * 1.2) + 25));
  const marketPotentialScore = Math.min(98, Math.round((twin.tam / 500000000) + 70));
  const projectedRevenue3Yr = (twin.arr * Math.pow(1 + twin.arrGrowthMoM / 100, 12)).toFixed(2);
  const riskScoreValue = Math.max(12, Math.min(85, Math.round(100 - twin.healthScore + (twin.runwayMonths < 12 ? 35 : 0))));

  return (
    <div className="space-y-6">
      {/* Top Banner: Digital Twin Health Index & Quick Summary */}
      <div className="glass relative overflow-hidden p-6 shadow-sm border border-slate-200 bg-white rounded-3xl">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-100/50 blur-3xl"></div>
        <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-purple-100/50 blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          <div className="flex items-center gap-5">
            {/* Health Score Circular Badge */}
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-blue-50 border border-blue-200 p-1 shadow-xs">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-white text-center shadow-xs">
                <span className="text-[10px] font-mono text-blue-600 uppercase tracking-wider font-bold">HEALTH INDEX</span>
                <span className="text-3xl font-black tracking-tight text-slate-900 stat-value">{businessHealthScore}</span>
                <span className="text-[9px] text-slate-500 font-mono font-bold">/100 INDEX</span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">{twin.name}</h2>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-mono font-bold text-blue-700 border border-blue-200">
                  {twin.industry}
                </span>
                <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-mono font-bold text-purple-700 border border-purple-200">
                  {twin.stage}
                </span>
                <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-mono font-bold text-cyan-700 border border-cyan-200">
                  {twin.businessModel}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600 max-w-2xl">{twin.tagline}</p>
              
              <div className="mt-2 flex items-center gap-4 text-xs font-mono text-slate-500 flex-wrap">
                <span>TAM: <strong className="text-slate-900">${(twin.tam / 1000000000).toFixed(1)}B</strong></span>
                <span>•</span>
                <span>Gross Margin: <strong className="text-emerald-600 font-bold">{twin.grossMargin}%</strong></span>
                <span>•</span>
                <span>Runway: <strong className={twin.runwayMonths < 12 ? 'text-amber-600 font-bold' : 'text-emerald-600 font-bold'}>{twin.runwayMonths} Months</strong></span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={onOpenSimulator}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Zap className="h-4 w-4 fill-white" />
              RUN WHAT-IF SIMULATION
            </button>
          </div>

        </div>
      </div>

      {/* Grid of the 6 Enterprise Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* CARD 1: Business Health */}
        <div className="glass-card rounded-2xl p-5 shadow-xs bg-white border border-slate-200 hover:border-blue-400 transition-all group relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Business Health</h3>
                <p className="text-[10px] text-slate-500 font-mono font-medium">Real-time operational vitality</p>
              </div>
            </div>
            <span className="text-xs font-bold font-mono px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              OPTIMAL
            </span>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-3xl font-black text-slate-900 stat-value">{businessHealthScore}<span className="text-xs text-slate-400 font-normal">/100</span></div>
            <span className="text-xs text-emerald-600 font-mono font-bold">+4 pts vs Q1</span>
          </div>

          {/* Animated Health Progress Meter */}
          <div className="mt-3">
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1 font-bold">
              <span>Core Telemetry Index</span>
              <span>{businessHealthScore}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-1000"
                style={{ width: `${businessHealthScore}%` }}
              ></div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs border-t border-slate-100 pt-3">
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">Gross Margin</span>
              <span className="font-bold text-emerald-600">{twin.grossMargin}%</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">LTV:CAC Ratio</span>
              <span className="font-bold text-blue-600">{twin.ltvCacRatio}x</span>
            </div>
          </div>
        </div>

        {/* CARD 2: Funding Score */}
        <div className="glass-card rounded-2xl p-5 shadow-xs bg-white border border-slate-200 hover:border-blue-400 transition-all group relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-purple-50 text-purple-600 border border-purple-200">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Funding Score</h3>
                <p className="text-[10px] text-slate-500 font-mono font-medium">Investor & diligence index</p>
              </div>
            </div>
            <span className="text-xs font-bold font-mono px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
              SERIES A READY
            </span>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-3xl font-black text-slate-900 stat-value">{fundingScore}<span className="text-xs text-slate-400 font-normal">/100</span></div>
            <span className="text-xs text-purple-600 font-mono font-bold">${(twin.valuation/1000000).toFixed(1)}M Val</span>
          </div>

          {/* Animated Progress Meter */}
          <div className="mt-3">
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1 font-bold">
              <span>Diligence & Capital Health</span>
              <span>{fundingScore}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-1000"
                style={{ width: `${fundingScore}%` }}
              ></div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs border-t border-slate-100 pt-3">
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">Runway Buffer</span>
              <span className={`font-bold ${twin.runwayMonths < 12 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {twin.runwayMonths} Months
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">Burn Rate</span>
              <span className="font-bold text-amber-600">${(twin.monthlyBurn/1000).toFixed(0)}k/mo</span>
            </div>
          </div>
        </div>

        {/* CARD 3: Innovation Score */}
        <div className="glass-card rounded-2xl p-5 shadow-xs bg-white border border-slate-200 hover:border-purple-400 transition-all group relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-purple-50 text-purple-600 border border-purple-200">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Innovation Score</h3>
                <p className="text-[10px] text-slate-500 font-mono font-medium">R&D & Moat Velocity</p>
              </div>
            </div>
            <span className="text-xs font-bold font-mono px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
              HIGH MOAT
            </span>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-3xl font-black text-slate-900 stat-value">{innovationScore}<span className="text-xs text-slate-400 font-normal">/100</span></div>
            <span className="text-xs text-purple-600 font-mono font-bold">Top 5% Cohort</span>
          </div>

          {/* Animated Progress Meter */}
          <div className="mt-3">
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1 font-bold">
              <span>Proprietary Tech Advantage</span>
              <span>{innovationScore}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-1000"
                style={{ width: `${innovationScore}%` }}
              ></div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs border-t border-slate-100 pt-3">
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">Product Velocity</span>
              <span className="font-bold text-purple-700">4.8 Deploy/wk</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">AI Twin Autonomy</span>
              <span className="font-bold text-blue-600">Gemini 3.6</span>
            </div>
          </div>
        </div>

        {/* CARD 4: Market Potential */}
        <div className="glass-card rounded-2xl p-5 shadow-xs bg-white border border-slate-200 hover:border-emerald-400 transition-all group relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                <Globe2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Market Potential</h3>
                <p className="text-[10px] text-slate-500 font-mono font-medium">TAM & Expansion Runway</p>
              </div>
            </div>
            <span className="text-xs font-bold font-mono px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              EXPANSIVE
            </span>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-3xl font-black text-slate-900 stat-value">{marketPotentialScore}<span className="text-xs text-slate-400 font-normal">/100</span></div>
            <span className="text-xs text-emerald-600 font-mono font-bold">${(twin.tam/1000000000).toFixed(1)}B TAM</span>
          </div>

          {/* Animated Progress Meter */}
          <div className="mt-3">
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1 font-bold">
              <span>Market Penetration Capacity</span>
              <span>{marketPotentialScore}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-1000"
                style={{ width: `${marketPotentialScore}%` }}
              ></div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs border-t border-slate-100 pt-3">
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">SAM Opportunity</span>
              <span className="font-bold text-slate-800">${(twin.tam * 0.15 / 1000000000).toFixed(2)}B</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">MoM Expansion</span>
              <span className="font-bold text-emerald-600">+{twin.arrGrowthMoM}%</span>
            </div>
          </div>
        </div>

        {/* CARD 5: Revenue Prediction */}
        <div className="glass-card rounded-2xl p-5 shadow-xs bg-white border border-slate-200 hover:border-blue-400 transition-all group relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Revenue Prediction</h3>
                <p className="text-[10px] text-slate-500 font-mono font-medium">36-Month Projected ARR</p>
              </div>
            </div>
            <span className="text-xs font-bold font-mono px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              ACCELERATING
            </span>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-3xl font-black text-slate-900 stat-value">${(twin.arr / 1000000).toFixed(2)}M<span className="text-xs text-slate-400 font-normal"> ARR</span></div>
            <span className="text-xs text-blue-600 font-mono font-bold">Projected ${projectedRevenue3Yr}M</span>
          </div>

          {/* Mini Sparkline Visualization */}
          <div className="mt-3">
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1 font-bold">
              <span>Trailing 12M Trajectory</span>
              <span className="text-emerald-600">+{twin.arrGrowthMoM}% MoM</span>
            </div>
            <div className="h-8 flex items-end gap-1 pt-1">
              {[25, 30, 38, 42, 50, 58, 65, 74, 82, 90, 96, 100].map((h, idx) => (
                <div 
                  key={idx}
                  className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-blue-400 opacity-80 hover:opacity-100 transition-all"
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs border-t border-slate-100 pt-3">
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">Current MRR</span>
              <span className="font-bold text-slate-900">${(twin.mrr / 1000).toFixed(0)}k</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">ARPU / Month</span>
              <span className="font-bold text-blue-600">${twin.activeCustomers ? Math.round(twin.mrr / twin.activeCustomers) : 450}</span>
            </div>
          </div>
        </div>

        {/* CARD 6: Risk Score */}
        <div className={`glass-card rounded-2xl p-5 shadow-xs bg-white transition-all group relative overflow-hidden border ${
          riskScoreValue > 40 
            ? 'border-amber-300 hover:border-amber-400' 
            : 'border-slate-200 hover:border-emerald-400'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-xl border ${
                riskScoreValue > 40 
                  ? 'bg-amber-50 text-amber-600 border-amber-200' 
                  : 'bg-emerald-50 text-emerald-600 border-emerald-200'
              }`}>
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Risk Score</h3>
                <p className="text-[10px] text-slate-500 font-mono font-medium">Stochastic Volatility Index</p>
              </div>
            </div>
            <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded-full border ${
              riskScoreValue > 40 
                ? 'bg-amber-50 text-amber-700 border-amber-200' 
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}>
              {riskScoreValue > 40 ? 'MODERATE RISK' : 'LOW RISK'}
            </span>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-3xl font-black text-slate-900 stat-value">{riskScoreValue}<span className="text-xs text-slate-400 font-normal">/100</span></div>
            <span className="text-xs text-slate-500 font-mono font-bold">Lower is safer</span>
          </div>

          {/* Animated Progress Meter */}
          <div className="mt-3">
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1 font-bold">
              <span>Macro & Competition Exposure</span>
              <span>{riskScoreValue}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${
                  riskScoreValue > 40 
                    ? 'bg-gradient-to-r from-amber-500 to-red-500' 
                    : 'bg-gradient-to-r from-emerald-500 to-blue-500'
                }`}
                style={{ width: `${riskScoreValue}%` }}
              ></div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs border-t border-slate-100 pt-3">
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">MoM Churn</span>
              <span className="font-bold text-amber-600">{twin.churnRateMoM}%</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">Burn Multiple</span>
              <span className="font-bold text-blue-600">{((twin.monthlyBurn * 12) / Math.max(1, twin.arr)).toFixed(2)}x</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

