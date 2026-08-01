import React, { useState } from 'react';
import { DigitalTwin } from '../../types/twin';
import { 
  DollarSign, 
  TrendingUp, 
  PieChart, 
  Calculator, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  Flame,
  ArrowRight
} from 'lucide-react';

interface FundingViewProps {
  twin: DigitalTwin;
}

export const FundingView: React.FC<FundingViewProps> = ({ twin }) => {
  const [targetRaise, setTargetRaise] = useState<number>(3000000);
  const [preMoneyValuation, setPreMoneyValuation] = useState<number>(twin.valuation || 15000000);

  const postMoneyValuation = preMoneyValuation + targetRaise;
  const dilutionPercent = ((targetRaise / postMoneyValuation) * 100).toFixed(1);
  const postRaiseRunway = Math.round(twin.runwayMonths + (targetRaise / Math.max(1, twin.monthlyBurn)));

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Hero Header */}
      <div className="glass p-6 rounded-3xl relative overflow-hidden shadow-xs bg-white border border-slate-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 shadow-2xs">
              <DollarSign className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">Funding & Valuation Modeling</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-bold">
                  VALUATION: ${(twin.valuation/1000000).toFixed(1)}M
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 font-medium">Capital raise planning, dilution calculator, and runway extension forecasting.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dilution Calculator */}
        <div className="lg:col-span-2 glass p-6 rounded-3xl space-y-6 bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="h-5 w-5 text-emerald-600" />
              Series A Dilution & Capital Simulator
            </h3>
            <span className="text-xs font-mono text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              POST-RAISE RUNWAY: {postRaiseRunway} MO
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Target Capital Raise Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono font-bold">
                <span className="text-slate-600">Target Capital Raise</span>
                <span className="text-emerald-600">${(targetRaise / 1000000).toFixed(2)}M</span>
              </div>
              <input
                type="range"
                min="500000"
                max="15000000"
                step="250000"
                value={targetRaise}
                onChange={(e) => setTargetRaise(Number(e.target.value))}
                className="w-full accent-emerald-600 bg-slate-100 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono font-bold text-slate-400">
                <span>$500k</span>
                <span>$15.0M</span>
              </div>
            </div>

            {/* Pre-Money Valuation Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono font-bold">
                <span className="text-slate-600">Pre-Money Valuation</span>
                <span className="text-blue-600">${(preMoneyValuation / 1000000).toFixed(2)}M</span>
              </div>
              <input
                type="range"
                min="5000000"
                max="50000000"
                step="1000000"
                value={preMoneyValuation}
                onChange={(e) => setPreMoneyValuation(Number(e.target.value))}
                className="w-full accent-blue-600 bg-slate-100 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono font-bold text-slate-400">
                <span>$5.0M</span>
                <span>$50.0M</span>
              </div>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-mono font-bold block">Pre-Money</span>
              <span className="text-lg font-black text-slate-900 stat-value">${(preMoneyValuation / 1000000).toFixed(2)}M</span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-mono font-bold block">Post-Money</span>
              <span className="text-lg font-black text-blue-600 stat-value">${(postMoneyValuation / 1000000).toFixed(2)}M</span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-mono font-bold block">Investor Dilution</span>
              <span className="text-lg font-black text-amber-600 stat-value">{dilutionPercent}%</span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-mono font-bold block">Extended Runway</span>
              <span className="text-lg font-black text-emerald-600 stat-value">+{Math.round(targetRaise / Math.max(1, twin.monthlyBurn))} Mo</span>
            </div>
          </div>
        </div>

        {/* Capital Options */}
        <div className="glass p-6 rounded-3xl space-y-4 bg-white border border-slate-200 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <PieChart className="h-5 w-5 text-blue-600" />
            Capital Vehicle Options
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-1">
              <div className="flex justify-between font-bold text-slate-900">
                <span>Priced Series A Round</span>
                <span className="text-emerald-700 font-mono font-bold">RECOMMENDED</span>
              </div>
              <p className="text-slate-600 text-[11px] font-medium">Best for institutional lead VC with board governance & growth support.</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex justify-between font-bold text-slate-900">
                <span>SAFE / Convertible Note</span>
                <span className="text-slate-500 font-mono">$20M Cap</span>
              </div>
              <p className="text-slate-600 text-[11px] font-medium">Fast execution with minimal legal fees for bridge funding.</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex justify-between font-bold text-slate-900">
                <span>Venture Debt Line</span>
                <span className="text-purple-600 font-mono font-bold">Non-Dilutive</span>
              </div>
              <p className="text-slate-600 text-[11px] font-medium">15% - 20% ARR leverage without giving up founder equity.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
