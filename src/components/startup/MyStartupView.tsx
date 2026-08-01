import React, { useState } from 'react';
import { DigitalTwin } from '../../types/twin';
import { 
  Rocket, 
  Users, 
  Cpu, 
  Target, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  BarChart2, 
  ShieldCheck, 
  Award,
  Layers,
  ArrowUpRight,
  Circle
} from 'lucide-react';

interface MyStartupViewProps {
  twin: DigitalTwin;
}

export const MyStartupView: React.FC<MyStartupViewProps> = ({ twin }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'team' | 'uniteconomics' | 'roadmap'>('profile');

  const teamBreakdown = [
    { role: 'Engineering & AI Research', count: Math.round(twin.teamSize * 0.45), percentage: 45, color: 'bg-blue-600' },
    { role: 'Product & Design', count: Math.round(twin.teamSize * 0.20), percentage: 20, color: 'bg-purple-600' },
    { role: 'Sales & Growth Marketing', count: Math.round(twin.teamSize * 0.25), percentage: 25, color: 'bg-emerald-600' },
    { role: 'Operations & Legal', count: Math.max(1, Math.round(twin.teamSize * 0.10)), percentage: 10, color: 'bg-amber-600' }
  ];

  const milestones = [
    { title: 'Series Seed ($2.5M Raised)', date: 'Q3 2025', status: 'completed', description: 'Led by Horizon Ventures with participation from YC alumni.' },
    { title: 'Nexora AI v2 Launch', date: 'Q1 2026', status: 'completed', description: 'Full Gemini 3.6 integration for automated scenario planning.' },
    { title: 'SOC2 Type II Compliance', date: 'Q2 2026', status: 'completed', description: 'Enterprise security certification for Fortune 500 pilots.' },
    { title: '$5M ARR Milestones & Series A', date: 'Q4 2026', status: 'in-progress', description: 'Targeting 3.5x YoY growth with 85% gross margins.' },
    { title: 'Global Enterprise Expansion', date: 'Q2 2027', status: 'upcoming', description: 'Opening EMEA and APAC regional data centers.' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Hero Header */}
      <div className="glass p-6 rounded-3xl relative overflow-hidden shadow-xs bg-white border border-slate-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shrink-0 shadow-2xs">
              <Rocket className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">{twin.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-mono font-bold">
                  {twin.stage}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 font-medium">{twin.tagline}</p>
              <div className="flex items-center gap-4 mt-2 text-xs font-mono text-slate-500">
                <span>Industry: <strong className="text-slate-900 font-bold">{twin.industry}</strong></span>
                <span>•</span>
                <span>Model: <strong className="text-blue-600 font-bold">{twin.businessModel}</strong></span>
                <span>•</span>
                <span>Founded: <strong className="text-slate-900 font-bold">2024</strong></span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-200 w-full md:w-auto">
            {(['profile', 'team', 'uniteconomics', 'roadmap'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 md:flex-initial px-3.5 py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'uniteconomics' ? 'Unit Economics' : tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TAB 1: PROFILE */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass p-6 rounded-3xl space-y-4 bg-white border border-slate-200 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              Executive Profile & Value Proposition
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {twin.name} is building the next-generation Nexora AI platform for enterprise financial and strategic decision modeling. By combining real-time ERP telemetry with Gemini 3.6 stochastic simulations, startups and growth engines stress-test cash runway, pricing pivots, and capital dilutive scenarios with 99.2% model confidence.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono font-bold uppercase block">Total Addressable</span>
                <span className="text-lg font-black text-blue-600 stat-value">${(twin.tam / 1000000000).toFixed(1)}B</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono font-bold uppercase block">Gross Margin</span>
                <span className="text-lg font-black text-emerald-600 stat-value">{twin.grossMargin}%</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono font-bold uppercase block">Team Headcount</span>
                <span className="text-lg font-black text-indigo-600 stat-value">{twin.teamSize} FTEs</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono font-bold uppercase block">Current Runway</span>
                <span className="text-lg font-black text-amber-600 stat-value">{twin.runwayMonths} Mo</span>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-3xl space-y-4 bg-white border border-slate-200 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-blue-600" />
              AI Twin Integration Telemetry
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-600 font-medium">Model Engine</span>
                <span className="font-mono font-bold text-blue-600">Gemini 3.6 Flash</span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-600 font-medium">Sync Latency</span>
                <span className="font-mono font-bold text-emerald-600">4 ms</span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-600 font-medium">Active Monte Carlo Trials</span>
                <span className="font-mono font-bold text-purple-600">100 Runs</span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-600 font-medium">Data Encryption</span>
                <span className="font-mono font-bold text-emerald-700">AES-256 GCM</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TEAM */}
      {activeTab === 'team' && (
        <div className="glass p-6 rounded-3xl space-y-6 bg-white border border-slate-200 shadow-xs">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Team Allocation & Talent Velocity ({twin.teamSize} Total Headcount)
              </h3>
              <p className="text-xs text-slate-500 font-medium">Headcount distribution across core operational departments</p>
            </div>
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              HIRING +3 FTE / Q
            </span>
          </div>

          <div className="space-y-4">
            {teamBreakdown.map((dept, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-800 font-bold">{dept.role}</span>
                  <span className="text-slate-500 font-mono font-bold">{dept.count} FTEs ({dept.percentage}%)</span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                  <div className={`h-full rounded-full ${dept.color} transition-all duration-700`} style={{ width: `${dept.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: UNIT ECONOMICS */}
      {activeTab === 'uniteconomics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass p-5 rounded-2xl space-y-2 bg-white border border-slate-200 shadow-xs">
            <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">CAC (Acquisition)</span>
            <div className="text-2xl font-black text-slate-900 stat-value">${twin.cac.toLocaleString()}</div>
            <p className="text-[11px] text-slate-500 font-medium">Blended across organic and direct outbound</p>
          </div>
          <div className="glass p-5 rounded-2xl space-y-2 bg-white border border-slate-200 shadow-xs">
            <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">LTV (Lifetime Value)</span>
            <div className="text-2xl font-black text-purple-600 stat-value">${(twin.cac * twin.ltvCacRatio).toLocaleString()}</div>
            <p className="text-[11px] text-purple-700 font-mono font-bold">{twin.ltvCacRatio}x LTV/CAC Ratio</p>
          </div>
          <div className="glass p-5 rounded-2xl space-y-2 bg-white border border-slate-200 shadow-xs">
            <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">Gross Margin</span>
            <div className="text-2xl font-black text-emerald-600 stat-value">{twin.grossMargin}%</div>
            <p className="text-[11px] text-slate-500 font-medium">High software efficiency margin</p>
          </div>
          <div className="glass p-5 rounded-2xl space-y-2 bg-white border border-slate-200 shadow-xs">
            <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">MoM Churn</span>
            <div className="text-2xl font-black text-blue-600 stat-value">{twin.churnRateMoM}%</div>
            <p className="text-[11px] text-emerald-700 font-mono font-bold">Net Retention: 118%</p>
          </div>
        </div>
      )}

      {/* TAB 4: ROADMAP */}
      {activeTab === 'roadmap' && (
        <div className="glass p-6 rounded-3xl space-y-6 bg-white border border-slate-200 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Target className="h-5 w-5 text-emerald-600" />
            Product & Capital Milestones Roadmap
          </h3>

          <div className="space-y-4">
            {milestones.map((ms, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-200">
                <div className="mt-0.5">
                  {ms.status === 'completed' && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
                  {ms.status === 'in-progress' && <Clock className="h-5 w-5 text-blue-600 animate-pulse" />}
                  {ms.status === 'upcoming' && <Circle className="h-5 w-5 text-slate-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-900">{ms.title}</h4>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200">
                      {ms.date}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 font-medium">{ms.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
