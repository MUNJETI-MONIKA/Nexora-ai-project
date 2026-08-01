import React, { useState, useEffect } from 'react';
import { DigitalTwin } from '../../types/twin';
import { SlidersHorizontal, Save, Database, Server, CheckCircle2, AlertTriangle, RefreshCw, Link as LinkIcon, HardDrive } from 'lucide-react';

interface TwinSettingsProps {
  twin: DigitalTwin;
  onUpdateTwin: (updated: DigitalTwin) => void;
}

interface DatabaseStats {
  isMongoDBConnected: boolean;
  mongoURI: string;
  dbState: number;
  dbName: string;
  storageMode: string;
  localFileLocation: string;
  totalTwins: number;
  totalSimulations: number;
}

export const TwinSettings: React.FC<TwinSettingsProps> = ({ twin, onUpdateTwin }) => {
  const [formData, setFormData] = useState<DigitalTwin>({ ...twin });
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Database Connection Manager state
  const [dbStats, setDbStats] = useState<DatabaseStats | null>(null);
  const [inputMongoURI, setInputMongoURI] = useState('');
  const [isConnectingDB, setIsConnectingDB] = useState(false);
  const [dbConnectFeedback, setDbConnectFeedback] = useState<{ success?: boolean; message?: string }>({});

  const fetchDbStats = () => {
    fetch('/api/database/stats')
      .then((res) => res.json())
      .then((data) => setDbStats(data))
      .catch((err) => console.warn('Failed fetching DB stats:', err));
  };

  useEffect(() => {
    fetchDbStats();
  }, []);

  const handleConnectMongo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMongoURI.trim()) return;

    setIsConnectingDB(true);
    setDbConnectFeedback({});

    try {
      const res = await fetch('/api/database/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mongoURI: inputMongoURI })
      });
      const data = await res.json();
      setDbConnectFeedback({ success: data.success, message: data.message });
      if (data.status) {
        setDbStats(data.status);
      } else {
        fetchDbStats();
      }
    } catch (err: any) {
      setDbConnectFeedback({ success: false, message: 'Failed to communicate with server DB endpoint.' });
    } finally {
      setIsConnectingDB(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mrr = Number(formData.mrr);
    const arr = mrr * 12;
    const monthlyBurn = Number(formData.monthlyBurn);
    const currentCapital = Number(formData.currentCapital);
    const cac = Number(formData.cac);
    const ltv = Number(formData.ltv);
    
    const updated: DigitalTwin = {
      ...formData,
      mrr,
      arr,
      monthlyBurn,
      currentCapital,
      cac,
      ltv,
      runwayMonths: monthlyBurn > 0 ? Number((currentCapital / monthlyBurn).toFixed(1)) : 36.0,
      ltvCacRatio: cac > 0 ? Number((ltv / cac).toFixed(1)) : 8.0,
      updatedAt: new Date().toISOString()
    };

    onUpdateTwin(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* MongoDB & Persistent Database Engine Panel */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider font-mono">
                MONGODB COMPASS & DATABASE INTEGRATION
              </h2>
              <p className="text-xs text-slate-600 font-medium">Connect your local MongoDB Compass or Cloud Atlas connection string</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold border ${
              dbStats?.isMongoDBConnected 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}>
              {dbStats?.isMongoDBConnected ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  MONGODB COMPASS CONNECTED
                </>
              ) : (
                <>
                  <HardDrive className="h-3.5 w-3.5 text-amber-600" />
                  LOCAL JSON FILE DB ACTIVE
                </>
              )}
            </span>
            <button 
              onClick={fetchDbStats}
              title="Refresh Database Stats"
              className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* DB Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] font-mono text-slate-500 font-bold uppercase mb-1">STORAGE ENGINE</div>
            <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Server className="h-4 w-4 text-blue-600" />
              {dbStats?.storageMode || 'Initializing...'}
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-1">
              DB Name: <span className="font-bold text-slate-700">{dbStats?.dbName || 'nexora_ai'}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] font-mono text-slate-500 font-bold uppercase mb-1">RECORD STATS</div>
            <div className="text-sm font-bold text-slate-900">
              {dbStats?.totalTwins ?? 0} Digital Twins | {dbStats?.totalSimulations ?? 0} Simulations
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-1">
              Auto-sync enabled across sessions
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] font-mono text-slate-500 font-bold uppercase mb-1">ACTIVE CONNECTION STRING</div>
            <div className="text-xs font-mono font-semibold text-slate-700 truncate">
              {dbStats?.mongoURI || 'Not configured (using local file)'}
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-1 truncate">
              {dbStats?.localFileLocation ? `File: ${dbStats.localFileLocation}` : ''}
            </div>
          </div>
        </div>

        {/* Connection Form */}
        <form onSubmit={handleConnectMongo} className="space-y-4 text-xs bg-slate-50/70 p-4 rounded-2xl border border-slate-200">
          <div>
            <label className="block text-slate-800 font-mono font-bold mb-1.5 flex items-center gap-2">
              <LinkIcon className="h-3.5 w-3.5 text-blue-600" />
              MongoDB Connection URI (MongoDB Compass / Atlas / Localhost)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. mongodb://localhost:27017/nexora_ai or mongodb+srv://username:password@cluster.mongodb.net/nexora"
                value={inputMongoURI}
                onChange={(e) => setInputMongoURI(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-blue-600 focus:outline-none font-mono text-xs"
              />
              <button
                type="submit"
                disabled={isConnectingDB || !inputMongoURI.trim()}
                className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-50 transition-all cursor-pointer"
              >
                {isConnectingDB ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Database className="h-3.5 w-3.5" />}
                TEST & CONNECT
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5 font-mono">
              Pro tip: You can paste your connection string directly from <strong>MongoDB Compass</strong>. If empty, the app automatically runs on persistent JSON file storage.
            </p>
          </div>

          {dbConnectFeedback.message && (
            <div className={`p-3 rounded-xl border text-xs font-mono flex items-start gap-2 ${
              dbConnectFeedback.success 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}>
              {dbConnectFeedback.success ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div>
                <strong>{dbConnectFeedback.success ? 'Connected Successfully!' : 'Notice:'}</strong> {dbConnectFeedback.message}
              </div>
            </div>
          )}
        </form>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
              <SlidersHorizontal className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider font-mono">
                EDIT DIGITAL TWIN UNIT ECONOMICS
              </h2>
              <p className="text-xs text-slate-600 font-medium font-sans">Modify core startup baseline variables and assumptions</p>
            </div>
          </div>

          {savedSuccess && (
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
              ✓ TWIN PARAMETERS UPDATED
            </span>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-xs">
          
          {/* General Information */}
          <div className="space-y-3">
            <h3 className="font-mono text-blue-700 font-bold uppercase text-[11px]">GENERAL PROFILE</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-mono font-bold mb-1">Startup Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-mono font-bold mb-1">Industry</label>
                <select
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value as any })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
                >
                  <option value="SaaS">SaaS</option>
                  <option value="FinTech">FinTech</option>
                  <option value="HealthTech">HealthTech</option>
                  <option value="CleanTech">CleanTech</option>
                  <option value="Consumer AI">Consumer AI</option>
                  <option value="E-Commerce">E-Commerce</option>
                  <option value="Hardware">Hardware</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Tagline & Value Proposition</label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
              />
            </div>
          </div>

          {/* Financials & Burn Rate */}
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <h3 className="font-mono text-blue-700 font-bold uppercase text-[11px]">FINANCIAL TELEMETRY</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-700 font-mono font-bold mb-1">Monthly Recurring Revenue ($ MRR)</label>
                <input
                  type="number"
                  value={formData.mrr}
                  onChange={(e) => setFormData({ ...formData, mrr: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-mono font-bold mb-1">Monthly Burn Rate ($/mo)</label>
                <input
                  type="number"
                  value={formData.monthlyBurn}
                  onChange={(e) => setFormData({ ...formData, monthlyBurn: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-mono font-bold mb-1">Current Cash Capital ($)</label>
                <input
                  type="number"
                  value={formData.currentCapital}
                  onChange={(e) => setFormData({ ...formData, currentCapital: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
                />
              </div>
            </div>
          </div>

          {/* Unit Economics */}
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <h3 className="font-mono text-blue-700 font-bold uppercase text-[11px]">UNIT ECONOMICS & EFFICIENCY</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-700 font-mono font-bold mb-1">Customer Acquisition Cost ($ CAC)</label>
                <input
                  type="number"
                  value={formData.cac}
                  onChange={(e) => setFormData({ ...formData, cac: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-mono font-bold mb-1">Lifetime Value ($ LTV)</label>
                <input
                  type="number"
                  value={formData.ltv}
                  onChange={(e) => setFormData({ ...formData, ltv: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-mono font-bold mb-1">Gross Margin (%)</label>
                <input
                  type="number"
                  value={formData.grossMargin}
                  onChange={(e) => setFormData({ ...formData, grossMargin: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-blue-700 transition-all shadow-xs cursor-pointer"
            >
              <Save className="h-4 w-4" />
              SAVE TWIN ASSUMPTIONS
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};
