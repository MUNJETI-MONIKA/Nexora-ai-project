import React from 'react';
import { 
  LayoutDashboard, 
  Zap, 
  Dices, 
  Briefcase, 
  MessageSquareCode, 
  SlidersHorizontal,
  Flame,
  ShieldAlert,
  Sparkles,
  ShieldCheck,
  Rocket,
  FileText,
  DollarSign,
  BarChart3
} from 'lucide-react';
import { DigitalTwin } from '../../types/twin';

interface SidebarProps {
  activeTab: string;
  onChangeTab: (tab: string) => void;
  twin: DigitalTwin;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onChangeTab, twin }) => {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      subtitle: 'Enterprise Health & Telemetry',
      icon: LayoutDashboard,
      badge: `${twin.healthScore}/100`,
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200 font-mono font-bold'
    },
    {
      id: 'mystartup',
      label: 'My Startup',
      subtitle: 'Profile, Team & Unit Economics',
      icon: Rocket,
      badge: twin.stage,
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200 font-mono font-bold'
    },
    {
      id: 'simulation',
      label: 'Simulation',
      subtitle: 'What-If Strategic Scenario Engine',
      icon: Zap,
      badge: 'LIVE AI',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-mono font-bold'
    },
    {
      id: 'aireports',
      label: 'AI Reports',
      subtitle: 'Gemini Executive Board Briefings',
      icon: FileText,
      badge: 'AI GEN',
      badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200 font-mono font-bold'
    },
    {
      id: 'funding',
      label: 'Funding',
      subtitle: 'Runway, Capital Raise & Valuation',
      icon: DollarSign,
      badge: `$${(twin.valuation/1000000).toFixed(1)}M`,
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-mono font-bold'
    },
    {
      id: 'investors',
      label: 'Investors',
      subtitle: 'Cap Table & Diligence Readiness',
      icon: Briefcase,
      badge: `${twin.investorReadinessScore}/100`,
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200 font-mono font-bold'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      subtitle: 'Cohort Analysis & Revenue Charts',
      icon: BarChart3,
      badge: '+34% MoM',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200 font-mono font-bold'
    },
    {
      id: 'auth',
      label: 'Auth & Security',
      subtitle: 'JWT, Sessions, 2FA, OAuth',
      icon: ShieldCheck,
      badge: 'SECURE',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-mono font-bold'
    },
    {
      id: 'settings',
      label: 'Settings',
      subtitle: 'Twin Assumptions & Parameters',
      icon: SlidersHorizontal,
      badge: null,
      badgeColor: ''
    }
  ];

  return (
    <aside className="w-full md:w-64 lg:w-72 shrink-0 border-r border-slate-200/80 bg-white/90 backdrop-blur-md p-3.5 md:sticky md:top-[57px] md:h-[calc(100vh-57px-36px)] overflow-y-auto no-scrollbar">
      
      {/* Nexora Quick Radar Summary Card */}
      <div className="glass bg-slate-50 border border-slate-200 mb-4 p-3.5 shadow-sm rounded-2xl">
        <div className="flex items-center justify-between text-xs font-mono uppercase text-blue-600 mb-1.5 font-bold">
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            NEXORA AI RADAR
          </span>
          <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] text-blue-800 border border-blue-200 font-mono font-bold">
            {twin.stage}
          </span>
        </div>
        <p className="text-sm font-bold text-slate-900 truncate">{twin.name}</p>
        <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5">{twin.tagline}</p>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs border-t border-slate-200 pt-2.5">
          <div className="bg-white rounded-lg p-2 border border-slate-200 shadow-2xs">
            <span className="text-[10px] text-slate-500 block font-mono font-bold">RUNWAY</span>
            <span className={`font-bold stat-value ${twin.runwayMonths < 12 ? 'text-amber-600' : 'text-emerald-600'}`}>
              {twin.runwayMonths} mo
            </span>
          </div>
          <div className="bg-white rounded-lg p-2 border border-slate-200 shadow-2xs">
            <span className="text-[10px] text-slate-500 block font-mono font-bold">ARR</span>
            <span className="font-bold stat-value text-blue-600">
              ${(twin.arr / 1000000).toFixed(2)}M
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <nav className="space-y-1.5">
        <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
          SIMULATION MODULES
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeTab(item.id)}
              className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-900 font-bold border border-blue-200 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-lg ${isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className={`font-medium ${isActive ? 'text-blue-900 font-bold' : 'text-slate-800'}`}>{item.label}</div>
                  <div className="text-[10px] text-slate-500 font-normal">{item.subtitle}</div>
                </div>
              </div>
              {item.badge && (
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Critical Alert Banner if Runway < 12m */}
      {twin.runwayMonths < 12 && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 shadow-2xs">
          <div className="flex items-center gap-1.5 font-bold text-amber-800 mb-1">
            <Flame className="h-4 w-4 text-amber-600 animate-bounce" />
            Runway Alert ({twin.runwayMonths} Months)
          </div>
          <p className="text-[11px] text-amber-700">
            Cash buffer below 12 months threshold. Run a decision simulation or open Monte Carlo stress test.
          </p>
        </div>
      )}

    </aside>
  );
};
