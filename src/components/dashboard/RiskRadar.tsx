import React from 'react';
import { RiskFactor } from '../../types/twin';
import { ShieldAlert, AlertTriangle, ShieldCheck, CheckCircle, ArrowRight } from 'lucide-react';

interface RiskRadarProps {
  risks: RiskFactor[];
  onOpenSimulator: () => void;
}

export const RiskRadar: React.FC<RiskRadarProps> = ({ risks, onOpenSimulator }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-mono flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-amber-600" />
          AI RISK RADAR & MITIGATION ROADMAP
        </h3>
        <span className="text-[10px] font-mono text-slate-500 font-bold">
          {risks.length} RISK VECTORS MONITORED
        </span>
      </div>

      <div className="space-y-3">
        {risks.map((risk, index) => {
          const isCritical = risk.severity === 'critical' || risk.severity === 'high';
          return (
            <div
              key={index}
              className={`rounded-2xl border p-4 transition-all ${
                isCritical 
                  ? 'border-amber-200 bg-amber-50/50 hover:border-amber-300' 
                  : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                    risk.severity === 'critical' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                    risk.severity === 'high' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                    'bg-blue-50 text-blue-700 border-blue-200'
                  }`}>
                    {risk.severity} SEVERITY
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 font-bold">{risk.category}</span>
                </div>
                <button
                  onClick={onOpenSimulator}
                  className="text-[10px] font-mono font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                >
                  STRESS TEST <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              <h4 className="mt-2 text-sm font-bold text-slate-900">{risk.title}</h4>
              <p className="mt-1 text-xs text-slate-600">{risk.description}</p>

              <div className="mt-3 rounded-xl bg-white p-2.5 border border-slate-200 text-xs shadow-2xs">
                <div className="flex items-center gap-1.5 font-bold text-emerald-700 text-[11px] mb-0.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  AI Recommended Mitigation Strategy:
                </div>
                <p className="text-slate-600 text-[11px]">{risk.mitigation}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
