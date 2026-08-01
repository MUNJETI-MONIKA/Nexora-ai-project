import React, { useState } from 'react';
import { DigitalTwin, UserProfile } from '../../types/twin';
import { 
  Bot, 
  ChevronDown, 
  Plus, 
  Sparkles, 
  Activity, 
  User, 
  Layers, 
  Zap, 
  CheckCircle2, 
  LogOut,
  ShieldCheck,
  Building2
} from 'lucide-react';

interface NavbarProps {
  twins: DigitalTwin[];
  activeTwin: DigitalTwin;
  onSelectTwin: (twin: DigitalTwin) => void;
  onOpenCreateModal: () => void;
  onOpenAuthModal: () => void;
  user: UserProfile | null;
  onLogout: () => void;
  activeTab: string;
  onChangeTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  twins,
  activeTwin,
  onSelectTwin,
  onOpenCreateModal,
  onOpenAuthModal,
  user,
  onLogout,
  activeTab,
  onChangeTab
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md px-4 lg:px-8 py-3 shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        
        {/* Brand Logo & Nexora AI Title */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onChangeTab('landing')}>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500 shadow-md shadow-blue-500/20 p-0.5">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
              <svg className="h-5 w-5 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 18V6l8 12V6" />
                <path d="M20 18V6" />
              </svg>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black tracking-wider text-slate-900 uppercase font-sans">
                NEXORA <span className="text-blue-600">AI</span>
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                ENGINE: ACTIVE
              </span>
            </div>
            <p className="text-[10px] text-purple-600 font-mono tracking-wider uppercase font-semibold">PREDICT. SIMULATE. SCALE.</p>
          </div>
        </div>

        {/* Digital Twin Selector & Controls */}
        <div className="flex items-center gap-3">
          
          {/* Twin Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="glass flex items-center gap-2.5 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-all hover:bg-slate-50 electric-glow border border-slate-200 bg-white"
            >
              <div className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]"></div>
              <Building2 className="h-3.5 w-3.5 text-blue-600" />
              <div className="text-left max-w-[130px] sm:max-w-[180px] truncate">
                <span className="block text-[10px] text-blue-600 font-mono uppercase tracking-wider font-bold">TARGET ENTITY</span>
                <span className="font-semibold text-slate-900 truncate block">{activeTwin.name}</span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400 ml-1" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-2 text-[10px] font-mono uppercase text-slate-500 border-b border-slate-100 flex justify-between items-center font-bold">
                  <span>SELECT TARGET ENTITY</span>
                  <span className="text-blue-600 font-mono">{twins.length} LOADED</span>
                </div>
                <div className="mt-1 space-y-1 max-h-64 overflow-y-auto">
                  {twins.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        onSelectTwin(t);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left rounded-xl px-3 py-2 text-xs transition-all flex items-center justify-between ${
                        t.id === activeTwin.id
                          ? 'bg-blue-50 text-blue-800 border border-blue-200'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <div className="truncate pr-2">
                        <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                          {t.name}
                          {t.id === activeTwin.id && <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 inline" />}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">${(t.arr / 1000000).toFixed(2)}M ARR • {t.stage}</div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-blue-700 font-bold">
                        {t.healthScore}%
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      onOpenCreateModal();
                    }}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-md hover:bg-blue-700 transition-all"
                  >
                    <Plus className="h-4 w-4" />
                    CREATE NEW NEXORA TWIN
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Landing Page Showcase Toggle Button */}
          <button
            onClick={() => onChangeTab('landing')}
            className={`hidden md:flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-mono font-medium transition-all ${
              activeTab === 'landing'
                ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
                : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            LANDING PAGE
          </button>

          {/* Quick Simulate Trigger */}
          <button
            onClick={() => onChangeTab('simulator')}
            className={`hidden md:flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all ${
              activeTab === 'simulator'
                ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-500/20'
                : 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200 hover:from-blue-100 hover:to-purple-100'
            }`}
          >
            <Zap className="h-3.5 w-3.5 text-purple-600 fill-purple-600" />
            SIMULATE DECISION
          </button>

          {/* User Profile / Auth */}
          <div className="relative">
            {user ? (
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 transition-all shadow-2xs"
              >
                <img
                  src={user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                  alt={user.name}
                  className="h-7 w-7 rounded-lg object-cover ring-1 ring-blue-500/50"
                />
                <span className="hidden lg:inline text-xs font-semibold text-slate-800">{user.name}</span>
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </button>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md hover:from-blue-700 hover:to-purple-700 transition-all"
              >
                <User className="h-3.5 w-3.5" />
                ENTERPRISE LOGIN
              </button>
            )}

            {profileOpen && user && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl backdrop-blur-xl z-50">
                <div className="border-b border-slate-100 pb-2 mb-2">
                  <p className="text-xs font-bold text-slate-900">{user.name}</p>
                  <p className="text-[10px] text-blue-600 font-mono font-bold">{user.role}</p>
                  <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                </div>
                <div className="space-y-1">
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      onChangeTab('auth');
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-blue-700 hover:bg-blue-50 transition-all font-mono"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
                    Auth & Security Hub
                  </button>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-rose-600 hover:bg-rose-50 transition-all"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
