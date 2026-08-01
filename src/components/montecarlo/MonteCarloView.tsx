import React, { useState } from 'react';
import { MonteCarloResult, DigitalTwin } from '../../types/twin';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { Dices, RefreshCw, AlertOctagon, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

interface MonteCarloViewProps {
  monteCarloResult: MonteCarloResult | null;
  activeTwin: DigitalTwin;
  onRunMonteCarlo: () => void;
  isLoading: boolean;
}

export const MonteCarloView: React.FC<MonteCarloViewProps> = ({
  monteCarloResult,
  activeTwin,
  onRunMonteCarlo,
  isLoading
}) => {
  const [activePreset, setActivePreset] = useState<'normal' | 'recession' | 'hypergrowth'>('normal');

  const formatCurrency = (val: number) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`;
    return `$${val}`;
  };

  // Build chart dataset combining P10, P50, and P90
  const chartData = monteCarloResult ? monteCarloResult.p50BaseCase.map((base, idx) => {
    const bear = monteCarloResult.p10BearCase[idx] || base;
    const bull = monteCarloResult.p90BullCase[idx] || base;
    return {
      month: base.month,
      p10Bear: bear.arr,
      p50Base: base.arr,
      p90Bull: bull.arr,
      cashBear: bear.cashBalance,
      cashBase: base.cashBalance,
      cashBull: bull.cashBalance
    };
  }) : [];

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl border border-purple-200 bg-white p-6 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-purple-600 animate-ping"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700">PROBABILISTIC STRESS TEST</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
              Monte Carlo 100-Scenario Volatility Engine
            </h2>
            <p className="text-xs text-slate-600 mt-0.5 max-w-2xl font-medium">
              Simulates 100 parallel stochastic market trials for {activeTwin.name}. Calculates exact P10 (Bear), P50 (Base), and P90 (Bull) ARR boundaries and 12-Month/24-Month survival probabilities.
            </p>
          </div>

          <button
            onClick={onRunMonteCarlo}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-500/20 hover:scale-[1.02] transition-all disabled:opacity-50 shrink-0 cursor-pointer"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? 'CALCULATING TRIALS...' : 'RUN 100 TRIALS'}
          </button>
        </div>
      </div>

      {/* Survival Probabilities & Confidence Metrics */}
      {monteCarloResult && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-500">12-MONTH SURVIVAL PROBABILITY</span>
            <div className="mt-1 text-3xl font-black font-mono text-emerald-600">
              {monteCarloResult.survivalProbability12M}%
            </div>
            <p className="text-[11px] text-slate-600 font-medium mt-1">
              {monteCarloResult.survivalProbability12M >= 80 ? 'Low risk of cash exhaustion in 12M' : 'HIGH RISK: Cash bridge required'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-500">24-MONTH SURVIVAL PROBABILITY</span>
            <div className={`mt-1 text-3xl font-black font-mono ${
              monteCarloResult.survivalProbability24M >= 60 ? 'text-blue-600' : 'text-amber-600'
            }`}>
              {monteCarloResult.survivalProbability24M}%
            </div>
            <p className="text-[11px] text-slate-600 font-medium mt-1">
              Long-term capital sustainability index
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-500">P90 BULL CASE ARR (12M)</span>
            <div className="mt-1 text-3xl font-black font-mono text-purple-600">
              ${(monteCarloResult.p90BullCase[11]?.arr / 1000000).toFixed(2)}M
            </div>
            <p className="text-[11px] text-slate-600 font-medium mt-1">
              Upper 90th percentile hypergrowth case
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-500">P10 BEAR CASE ARR (12M)</span>
            <div className="mt-1 text-3xl font-black font-mono text-rose-600">
              ${(monteCarloResult.p10BearCase[11]?.arr / 1000000).toFixed(2)}M
            </div>
            <p className="text-[11px] text-slate-600 font-medium mt-1">
              Lower 10th percentile stress boundary
            </p>
          </div>

        </div>
      )}

      {/* Probabilistic Band Chart */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono flex items-center gap-2">
            <Dices className="h-4 w-4 text-purple-600" />
            STOCHASTIC PROBABILITY DISTRIBUTION CURVE (ARR)
          </h3>
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
            CONFIDENCE BAND: 80% (P10 - P90)
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="bullGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9333EA" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#9333EA" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} tickFormatter={formatCurrency} />
              <Tooltip
                contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', borderRadius: '12px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                formatter={(val: any) => [`$${Number(val).toLocaleString()}`, '']}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }} />
              <Area type="monotone" dataKey="p90Bull" name="P90 Bull Case (Upper 10%)" stroke="#9333EA" strokeWidth={2} fillOpacity={1} fill="url(#bullGrad)" />
              <Area type="monotone" dataKey="p50Base" name="P50 Expected Base Case" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#baseGrad)" />
              <Area type="monotone" dataKey="p10Bear" name="P10 Bear Stress Case" stroke="#EF4444" strokeWidth={2} fillOpacity={0} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
