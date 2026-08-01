import React, { useState } from 'react';
import { DigitalTwin } from '../../types/twin';
import { Building2, Sparkles, X, Plus, Zap } from 'lucide-react';

interface CreateTwinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTwin: (newTwinData: Partial<DigitalTwin>) => void;
  isCreating: boolean;
}

export const CreateTwinModal: React.FC<CreateTwinModalProps> = ({
  isOpen,
  onClose,
  onCreateTwin,
  isCreating
}) => {
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [industry, setIndustry] = useState<DigitalTwin['industry']>('SaaS');
  const [stage, setStage] = useState<DigitalTwin['stage']>('Seed');
  const [businessModel, setBusinessModel] = useState<DigitalTwin['businessModel']>('B2B SaaS');
  const [mrr, setMrr] = useState<number>(60000);
  const [monthlyBurn, setMonthlyBurn] = useState<number>(45000);
  const [currentCapital, setCurrentCapital] = useState<number>(800000);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onCreateTwin({
      name,
      tagline: tagline || `Nexora AI Digital Twin for ${name}`,
      industry,
      stage,
      businessModel,
      mrr: Number(mrr),
      monthlyBurn: Number(monthlyBurn),
      currentCapital: Number(currentCapital),
      arrGrowthMoM: 12,
      grossMargin: 80,
      cac: 1800,
      ltv: 16000,
      teamSize: 10,
      activeCustomers: 50
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900 uppercase font-mono">SPIN UP NEW NEXORA TWIN</h3>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-mono font-bold mb-1">Startup Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. 'PayFlow AI' or 'CyberLock'"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-mono font-bold mb-1">Tagline & One-Line Pitch</label>
            <input
              type="text"
              placeholder="e.g. 'Automated cross-border settlement API for fintech platforms'"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Industry Sector</label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value as any)}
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

            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Funding Stage</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as any)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
              >
                <option value="Pre-Seed">Pre-Seed</option>
                <option value="Seed">Seed</option>
                <option value="Series A">Series A</option>
                <option value="Series B">Series B</option>
                <option value="Bootstrapped">Bootstrapped</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Monthly MRR ($)</label>
              <input
                type="number"
                value={mrr}
                onChange={(e) => setMrr(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Burn Rate ($/mo)</label>
              <input
                type="number"
                value={monthlyBurn}
                onChange={(e) => setMonthlyBurn(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Cash Reserve ($)</label>
              <input
                type="number"
                value={currentCapital}
                onChange={(e) => setCurrentCapital(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
              />
            </div>
          </div>

          <div className="rounded-xl bg-blue-50 p-3 border border-blue-200 text-[11px] text-blue-800 font-medium flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600 shrink-0" />
            AI Digital Twin engine will automatically extrapolate unit economics & risk vectors.
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isCreating}
              className="rounded-xl bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-700 flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <Zap className="h-4 w-4 fill-white" />
              {isCreating ? 'INITIALIZING...' : 'INITIALIZE TWIN'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
