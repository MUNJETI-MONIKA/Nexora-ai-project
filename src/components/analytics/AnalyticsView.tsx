import React from 'react';
import { DigitalTwin } from '../../types/twin';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Zap, 
  PieChart, 
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { FinancialCharts } from '../dashboard/FinancialCharts';

interface AnalyticsViewProps {
  twin: DigitalTwin;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ twin }) => {
  const cohortRetention = [
    { month: 'Month 1', retention: '100%' },
    { month: 'Month 3', retention: '94%' },
    { month: 'Month 6', retention: '89%' },
    { month: 'Month 12', retention: '85%' },
    { month: 'Month 24', retention: '82%' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Hero Header */}
      <div className="glass p-6 rounded-3xl relative overflow-hidden shadow-xs bg-white border border-slate-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 shrink-0 shadow-2xs">
              <BarChart3 className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">Advanced Enterprise Analytics</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-xs font-mono font-bold">
                  REAL-TIME ERP
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 font-medium">Cohort retention curves, ARR growth velocity, and gross margin analytics.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Financial Charts Component */}
      <FinancialCharts twin={twin} />

      {/* Cohorts & Unit Economics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Cohort Retention Table */}
        <div className="glass p-6 rounded-3xl space-y-4 bg-white border border-slate-200 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            Logo Cohort Retention Curve
          </h3>

          <div className="space-y-3">
            {cohortRetention.map((c, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-slate-700 font-mono font-bold">{c.month}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: c.retention }}></div>
                  </div>
                  <span className="font-bold text-blue-600 font-mono w-10 text-right">{c.retention}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Health Matrix */}
        <div className="glass p-6 rounded-3xl space-y-4 bg-white border border-slate-200 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Activity className="h-5 w-5 text-emerald-600" />
            Unit Efficiency Matrix
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-mono font-bold block uppercase">CAC Payback</span>
              <span className="text-xl font-black text-emerald-600 stat-value">3.2 Months</span>
              <p className="text-[11px] text-slate-500 font-medium">Fast capital return cycle</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-mono font-bold block uppercase">Net Dollar Retention</span>
              <span className="text-xl font-black text-blue-600 stat-value">118% NDR</span>
              <p className="text-[11px] text-slate-500 font-medium">Strong expansion revenue</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-mono font-bold block uppercase">Gross Margin</span>
              <span className="text-xl font-black text-purple-600 stat-value">{twin.grossMargin}%</span>
              <p className="text-[11px] text-slate-500 font-medium">Software gross profit</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-mono font-bold block uppercase">Magic Number</span>
              <span className="text-xl font-black text-amber-600 stat-value">1.45x</span>
              <p className="text-[11px] text-slate-500 font-medium">High sales efficiency ratio</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
