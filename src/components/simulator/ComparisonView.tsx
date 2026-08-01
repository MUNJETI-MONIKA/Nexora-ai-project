import React from 'react';
import { SimulationResult, DigitalTwin } from '../../types/twin';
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
import { 
  CheckCircle2, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowDownRight, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  Award, 
  Layers,
  ShieldCheck,
  Flame
} from 'lucide-react';

interface ComparisonViewProps {
  simulationResult: SimulationResult;
  activeTwin: DigitalTwin;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ simulationResult, activeTwin }) => {
  const { baselineMetrics, simulatedMetrics, deltaMetrics, projections, aiExecutiveSummary, keyRisksAndTradeoffs, strategicRecommendations } = simulationResult;

  const formatCurrency = (val: number) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`;
    return `$${val}`;
  };

  return (
    <div className="space-y-6">
      
      {/* Simulation Result Header Card */}
      <div className="rounded-3xl border border-blue-200 bg-white p-6 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
          <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
            SIMULATION BRANCH GENERATED
          </span>
        </div>

        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="h-5 w-5 text-blue-600" />
          <h3 className="text-base font-bold text-slate-900 font-mono uppercase tracking-wider">
            AI DIGITAL TWIN SIMULATION REPORT
          </h3>
        </div>
        <p className="text-xs text-slate-600 max-w-3xl leading-relaxed font-medium">
          {aiExecutiveSummary}
        </p>

        {/* Delta Key Metric Pill Badges */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
            <span className="text-[10px] text-slate-500 font-bold block">ARR DELTA</span>
            <div className="flex items-center gap-1 font-bold text-base mt-0.5">
              <span className={deltaMetrics.arrPercent >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                {deltaMetrics.arrPercent >= 0 ? '+' : ''}{deltaMetrics.arrPercent}%
              </span>
              {deltaMetrics.arrPercent >= 0 ? <ArrowUpRight className="h-4 w-4 text-emerald-600" /> : <ArrowDownRight className="h-4 w-4 text-rose-600" />}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
            <span className="text-[10px] text-slate-500 font-bold block">RUNWAY SHIFT</span>
            <div className="flex items-center gap-1 font-bold text-base mt-0.5">
              <span className={deltaMetrics.runwayMonths >= 0 ? 'text-emerald-600' : (simulatedMetrics.runwayMonths < 12 ? 'text-amber-600' : 'text-slate-800')}>
                {deltaMetrics.runwayMonths >= 0 ? '+' : ''}{deltaMetrics.runwayMonths} mo
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
            <span className="text-[10px] text-slate-500 font-bold block">VALUATION DELTA</span>
            <div className="flex items-center gap-1 font-bold text-base mt-0.5">
              <span className={deltaMetrics.valuationPercent >= 0 ? 'text-blue-600' : 'text-rose-600'}>
                {deltaMetrics.valuationPercent >= 0 ? '+' : ''}{deltaMetrics.valuationPercent}%
              </span>
              <ArrowUpRight className="h-4 w-4 text-blue-600" />
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
            <span className="text-[10px] text-slate-500 font-bold block">HEALTH INDEX</span>
            <div className="flex items-center gap-1 font-bold text-base mt-0.5">
              <span className={deltaMetrics.healthScore >= 0 ? 'text-emerald-600' : 'text-amber-600'}>
                {simulatedMetrics.healthScore}/100
              </span>
              <span className="text-[10px] text-slate-500">({deltaMetrics.healthScore >= 0 ? '+' : ''}{deltaMetrics.healthScore})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Metric Comparison Table */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono mb-3 flex items-center gap-2">
          <Layers className="h-4 w-4 text-blue-600" />
          BASELINE TWIN vs SIMULATED BRANCH COMPARISON
        </h4>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-bold">
                <th className="py-2.5 px-3">METRIC</th>
                <th className="py-2.5 px-3 text-slate-700">BASELINE TWIN</th>
                <th className="py-2.5 px-3 text-blue-600">SIMULATED BRANCH</th>
                <th className="py-2.5 px-3 text-right">NET DELTA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 px-3 font-bold text-slate-900">ARR (Annual Run Rate)</td>
                <td className="py-3 px-3 text-slate-600">${(baselineMetrics.arr / 1000000).toFixed(2)}M</td>
                <td className="py-3 px-3 font-bold text-blue-600">${(simulatedMetrics.arr / 1000000).toFixed(2)}M</td>
                <td className="py-3 px-3 text-right font-bold text-emerald-600">
                  +${((simulatedMetrics.arr - baselineMetrics.arr)/1000).toFixed(0)}k
                </td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-slate-900">Monthly Burn Rate</td>
                <td className="py-3 px-3 text-slate-600">${(baselineMetrics.burnRate / 1000).toFixed(0)}k/mo</td>
                <td className="py-3 px-3 font-bold text-amber-600">${(simulatedMetrics.burnRate / 1000).toFixed(0)}k/mo</td>
                <td className={`py-3 px-3 text-right font-bold ${deltaMetrics.burnRateDelta <= 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {deltaMetrics.burnRateDelta >= 0 ? `+$${(deltaMetrics.burnRateDelta/1000).toFixed(0)}k` : `-$${Math.abs(deltaMetrics.burnRateDelta/1000).toFixed(0)}k`}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-slate-900">Cash Runway Buffer</td>
                <td className="py-3 px-3 text-slate-600">{baselineMetrics.runwayMonths} months</td>
                <td className={`py-3 px-3 font-bold ${simulatedMetrics.runwayMonths < 12 ? 'text-amber-600' : 'text-blue-600'}`}>
                  {simulatedMetrics.runwayMonths} months
                </td>
                <td className={`py-3 px-3 text-right font-bold ${deltaMetrics.runwayMonths >= 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {deltaMetrics.runwayMonths >= 0 ? '+' : ''}{deltaMetrics.runwayMonths} mo
                </td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-slate-900">Valuation Benchmark</td>
                <td className="py-3 px-3 text-slate-600">${(baselineMetrics.valuation / 1000000).toFixed(1)}M</td>
                <td className="py-3 px-3 font-bold text-blue-600">${(simulatedMetrics.valuation / 1000000).toFixed(1)}M</td>
                <td className="py-3 px-3 text-right font-bold text-blue-600">
                  +${((simulatedMetrics.valuation - baselineMetrics.valuation)/1000000).toFixed(1)}M
                </td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-slate-900">Digital Twin Health Score</td>
                <td className="py-3 px-3 text-slate-600">{baselineMetrics.healthScore}/100</td>
                <td className="py-3 px-3 font-bold text-emerald-600">{simulatedMetrics.healthScore}/100</td>
                <td className="py-3 px-3 text-right font-bold text-emerald-600">
                  {deltaMetrics.healthScore >= 0 ? '+' : ''}{deltaMetrics.healthScore} pts
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Projection Area Chart */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-blue-600" />
          12-MONTH SIMULATED REVENUE TRAJECTORY
        </h4>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projections} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="simArrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} tickFormatter={formatCurrency} />
              <Tooltip
                contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', borderRadius: '12px', fontSize: '12px', color: '#0F172A' }}
                formatter={(val: any) => [`$${Number(val).toLocaleString()}`, '']}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }} />
              <Area type="monotone" dataKey="arr" name="Simulated ARR" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#simArrGrad)" />
              <Area type="monotone" dataKey="cashBalance" name="Simulated Cash Balance" stroke="#10B981" strokeWidth={2} fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Two Column Grid: Risks vs Strategic Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Risks & Tradeoffs Card */}
        <div className="rounded-3xl border border-amber-200 bg-amber-50/50 p-5 shadow-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 font-mono mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            SIMULATION TRADEOFFS & RISK FACTORS
          </h4>
          <ul className="space-y-2.5 text-xs">
            {keyRisksAndTradeoffs.map((risk, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700 bg-white p-2.5 rounded-xl border border-amber-200 font-medium">
                <span className="flex h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                <span>{risk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* AI Actionable Recommendations Card */}
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-mono mb-3 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            STRATEGIC EXECUTION PLAYBOOK
          </h4>
          <ul className="space-y-2.5 text-xs">
            {strategicRecommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-800 bg-white p-2.5 rounded-xl border border-emerald-200 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
};
