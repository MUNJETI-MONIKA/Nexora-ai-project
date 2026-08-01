import React, { useState } from 'react';
import { InvestorDiligence, DigitalTwin } from '../../types/twin';
import { Briefcase, Award, TrendingUp, AlertTriangle, ShieldCheck, DollarSign, PieChart, Users, ArrowUpRight } from 'lucide-react';

interface InvestorViewProps {
  investorDiligence: InvestorDiligence | null;
  activeTwin: DigitalTwin;
}

export const InvestorView: React.FC<InvestorViewProps> = ({ investorDiligence, activeTwin }) => {
  const [targetRaise, setTargetRaise] = useState<number>(
    investorDiligence?.recommendedTargetRaise || activeTwin.monthlyBurn * 18
  );
  const [preMoney, setPreMoney] = useState<number>(
    investorDiligence?.recommendedValuation || activeTwin.valuation
  );

  const postMoney = preMoney + targetRaise;
  const newInvestorEquityPct = Number(((targetRaise / postMoney) * 100).toFixed(1));
  const founderEquityPostRound = Number((62.5 * (1 - (targetRaise / postMoney))).toFixed(1));

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl border border-blue-200 bg-white p-6 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600 animate-ping"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-700">PITCH & VALUATION MATRIX</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
              Investor Diligence & Cap Table Simulator
            </h2>
            <p className="text-xs text-slate-600 mt-0.5 max-w-2xl font-medium">
              Quantitative valuation models (DCF vs SaaS Revenue Multiples), diligence red flags, and funding round dilution simulator for {activeTwin.name}.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-blue-50/80 p-3 rounded-2xl border border-blue-200">
            <Award className="h-8 w-8 text-blue-600" />
            <div>
              <span className="text-[10px] font-mono text-slate-500 font-bold block uppercase">READINESS SCORE</span>
              <span className="text-2xl font-black font-mono text-blue-700">
                {investorDiligence?.overallReadinessScore || activeTwin.investorReadinessScore}/100
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Valuation Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* DCF Valuation */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500">DISCOUNTED CASH FLOW (DCF)</span>
          <div className="mt-1 text-2xl font-black font-mono text-slate-900">
            ${((investorDiligence?.valuationDCF || activeTwin.valuation * 0.92) / 1000000).toFixed(1)}M
          </div>
          <p className="text-[11px] text-slate-500 font-medium mt-1">5-Year NPV model discounted at 18% WACC</p>
        </div>

        {/* Revenue Multiples */}
        <div className="rounded-2xl border border-blue-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase text-blue-700">REVENUE MULTIPLE (12x ARR)</span>
          <div className="mt-1 text-2xl font-black font-mono text-blue-600">
            ${((investorDiligence?.valuationMultiple || activeTwin.arr * 12) / 1000000).toFixed(1)}M
          </div>
          <p className="text-[11px] text-slate-500 font-medium mt-1">Based on current market B2B SaaS index</p>
        </div>

        {/* Recommended Raise */}
        <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase text-emerald-700">RECOMMENDED FUNDING ROUND</span>
          <div className="mt-1 text-2xl font-black font-mono text-emerald-600">
            ${((investorDiligence?.recommendedTargetRaise || activeTwin.monthlyBurn * 18) / 1000000).toFixed(2)}M
          </div>
          <p className="text-[11px] text-slate-500 font-medium mt-1">
            Targeting 18 months runway for {investorDiligence?.recommendedFundingRound || 'Seed'} round
          </p>
        </div>

      </div>

      {/* Interactive Dilution & Round Simulator */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono mb-4 flex items-center gap-2">
          <PieChart className="h-4 w-4 text-blue-600" />
          NEXT FUNDING ROUND DILUTION SIMULATOR
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-mono text-slate-700 font-bold mb-1">
                <span>Target Capital Raise:</span>
                <span className="font-bold text-blue-600">${(targetRaise / 1000000).toFixed(2)}M</span>
              </div>
              <input
                type="range"
                min={200000}
                max={10000000}
                step={100000}
                value={targetRaise}
                onChange={(e) => setTargetRaise(Number(e.target.value))}
                className="w-full accent-blue-600 bg-slate-100"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-slate-700 font-bold mb-1">
                <span>Pre-Money Valuation:</span>
                <span className="font-bold text-blue-600">${(preMoney / 1000000).toFixed(1)}M</span>
              </div>
              <input
                type="range"
                min={1000000}
                max={50000000}
                step={500000}
                value={preMoney}
                onChange={(e) => setPreMoney(Number(e.target.value))}
                className="w-full accent-blue-600 bg-slate-100"
              />
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-600 font-bold">Post-Money Valuation:</span>
                <span className="font-bold text-slate-900">${(postMoney / 1000000).toFixed(2)}M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 font-bold">New Investor Equity Sold:</span>
                <span className="font-bold text-blue-600">{newInvestorEquityPct}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 font-bold">Founder Post-Round Equity:</span>
                <span className="font-bold text-emerald-600">{founderEquityPostRound}%</span>
              </div>
            </div>
          </div>

          {/* Cap Table Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase text-slate-800">PRE-ROUND CAP TABLE</h4>
            <div className="space-y-2">
              {(investorDiligence?.capTable || []).map((item, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 border border-slate-200 text-xs font-mono">
                  <div>
                    <div className="font-bold text-slate-900">{item.shareholder}</div>
                    <div className="text-[10px] text-slate-500 font-medium">{item.role}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-600">{item.equityPercent}%</div>
                    <div className="text-[10px] text-slate-500 font-medium">{item.shares.toLocaleString()} shares</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Diligence Checklist: Green Flags & Red Flags */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Green Flags */}
        <div className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-mono mb-3 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            INVESTOR GREEN FLAGS (STRENGTHS)
          </h4>
          <div className="space-y-2.5 text-xs">
            {(investorDiligence?.greenFlags || []).map((flag, idx) => (
              <div key={idx} className="rounded-xl bg-emerald-50/50 p-3 border border-emerald-200">
                <div className="font-bold text-emerald-800 flex items-center gap-1.5">
                  <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600" />
                  {flag.highlight}
                </div>
                <p className="text-[11px] text-slate-600 mt-1 font-medium">{flag.whyInvestorsLoveIt}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Red Flags / Risk Areas */}
        <div className="rounded-3xl border border-rose-200 bg-white p-5 shadow-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 font-mono mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-600" />
            INVESTOR DILIGENCE RED FLAGS
          </h4>
          <div className="space-y-2.5 text-xs">
            {(investorDiligence?.redFlags || []).map((flag, idx) => (
              <div key={idx} className="rounded-xl bg-rose-50/50 p-3 border border-rose-200">
                <div className="font-bold text-rose-800">{flag.issue}</div>
                <p className="text-[11px] text-slate-600 mt-0.5 font-medium">{flag.impact}</p>
                <div className="mt-1.5 text-[10px] text-blue-700 font-mono font-bold">
                  Action: {flag.recommendation}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
