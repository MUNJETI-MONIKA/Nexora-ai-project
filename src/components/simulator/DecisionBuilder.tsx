import React, { useState } from 'react';
import { StrategicDecision, DigitalTwin } from '../../types/twin';
import { PRESET_DECISIONS } from '../../data/initialTwins';
import { Zap, Plus, Trash2, Sliders, CheckCircle2, Sparkles, DollarSign, TrendingUp, AlertCircle } from 'lucide-react';

interface DecisionBuilderProps {
  activeTwin: DigitalTwin;
  selectedDecisions: StrategicDecision[];
  onToggleDecision: (decision: StrategicDecision) => void;
  onAddCustomDecision: (decision: StrategicDecision) => void;
  onRemoveDecision: (id: string) => void;
  onRunSimulation: (customPrompt?: string) => void;
  isSimulating: boolean;
}

export const DecisionBuilder: React.FC<DecisionBuilderProps> = ({
  activeTwin,
  selectedDecisions,
  onToggleDecision,
  onAddCustomDecision,
  onRemoveDecision,
  onRunSimulation,
  isSimulating
}) => {
  const [customPrompt, setCustomPrompt] = useState('');
  const [showCustomModal, setShowCustomModal] = useState(false);

  // Custom Decision Form State
  const [customTitle, setCustomTitle] = useState('');
  const [customCategory, setCustomCategory] = useState<StrategicDecision['category']>('pricing');
  const [customDescription, setCustomDescription] = useState('');
  const [costOneTime, setCostOneTime] = useState<number>(10000);
  const [costMonthlyDelta, setCostMonthlyDelta] = useState<number>(5000);
  const [revImpact, setRevImpact] = useState<number>(15);

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle) return;
    const newDec: StrategicDecision = {
      id: 'custom-dec-' + Date.now(),
      title: customTitle,
      category: customCategory,
      description: customDescription || `Custom strategic decision for ${activeTwin.name}`,
      costOneTime: Number(costOneTime) || 0,
      costMonthlyDelta: Number(costMonthlyDelta) || 0,
      expectedRevenueImpactMoM: Number(revImpact) || 0,
      expectedCACDelta: 0,
      expectedChurnDelta: 0,
      timeToImpactMonths: 2,
      confidenceScore: 85,
      status: 'simulated'
    };
    onAddCustomDecision(newDec);
    setShowCustomModal(false);
    setCustomTitle('');
    setCustomDescription('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl border border-blue-200 bg-white p-6 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600 animate-ping"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-700">DECISION SANDBOX</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
              What-If Strategic Decision Simulator
            </h2>
            <p className="text-xs text-slate-600 mt-0.5 font-medium">
              Select or build strategic business decisions to stress-test their multi-quarter impact on ARR, Burn Rate, Runway, and Valuation before investing capital.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCustomModal(true)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4 text-blue-600" />
              CREATE CUSTOM LEVER
            </button>
            <button
              onClick={() => onRunSimulation(customPrompt)}
              disabled={isSimulating}
              className="flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:scale-[1.02] transition-all disabled:opacity-50 cursor-pointer"
            >
              <Zap className={`h-4 w-4 fill-white ${isSimulating ? 'animate-spin' : ''}`} />
              {isSimulating ? 'SIMULATING TWIN...' : 'RUN SIMULATION'}
            </button>
          </div>
        </div>
      </div>

      {/* Custom AI Strategic Prompt Input */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <label className="block text-xs font-mono font-bold uppercase text-blue-700 mb-1.5 flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-blue-600" />
          AI CUSTOM STRATEGIC PROMPT (OPTIONAL)
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="e.g. 'What if we raise pricing by 30%, hire 2 senior AI engineers, and enter the EU market simultaneously?'"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
          <button
            onClick={() => onRunSimulation(customPrompt)}
            disabled={isSimulating || !customPrompt.trim()}
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition-all disabled:opacity-40 cursor-pointer"
          >
            SIMULATE PROMPT
          </button>
        </div>
      </div>

      {/* Decision Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PRESET_DECISIONS.map((dec) => {
          const isSelected = selectedDecisions.some((s) => s.id === dec.id);
          return (
            <div
              key={dec.id}
              onClick={() => onToggleDecision(dec)}
              className={`cursor-pointer rounded-2xl border p-4 transition-all relative ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/70 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                  dec.category === 'pricing' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                  dec.category === 'marketing' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                  dec.category === 'hiring' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                  'bg-indigo-50 text-indigo-700 border-indigo-200'
                }`}>
                  {dec.category}
                </span>

                <div className={`h-5 w-5 rounded-full border flex items-center justify-center transition-all ${
                  isSelected ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                }`}>
                  {isSelected && <CheckCircle2 className="h-4 w-4 stroke-[3]" />}
                </div>
              </div>

              <h3 className="mt-2.5 text-sm font-bold text-slate-900">{dec.title}</h3>
              <p className="mt-1 text-xs text-slate-600 line-clamp-2 font-medium">{dec.description}</p>

              <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-mono border-t border-slate-100 pt-2.5">
                <div>
                  <span className="text-slate-500 block text-[10px] font-bold">COST DELTA</span>
                  <span className={dec.costMonthlyDelta <= 0 ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                    {dec.costMonthlyDelta > 0 ? `+$${(dec.costMonthlyDelta/1000).toFixed(0)}k/mo` : `-$${Math.abs(dec.costMonthlyDelta/1000).toFixed(0)}k/mo`}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] font-bold">EXPECTED REV</span>
                  <span className="text-blue-600 font-bold">
                    +{dec.expectedRevenueImpactMoM}% MoM
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Creating Custom Lever */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-600" />
              CREATE CUSTOM STRATEGIC LEVER
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">Define custom cost, hiring, or pricing parameters to test.</p>

            <form onSubmit={handleCreateCustom} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block font-mono font-bold text-slate-700 mb-1">Decision Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 'Sponsor Top Developer Conference ($25k)'"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                  >
                    <option value="pricing">Pricing</option>
                    <option value="marketing">Marketing</option>
                    <option value="hiring">Hiring</option>
                    <option value="product">Product</option>
                    <option value="expansion">Expansion</option>
                    <option value="operations">Operations</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono font-bold text-slate-700 mb-1">One-Time Cost ($)</label>
                  <input
                    type="number"
                    value={costOneTime}
                    onChange={(e) => setCostOneTime(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono font-bold text-slate-700 mb-1">Monthly Burn Delta ($/mo)</label>
                  <input
                    type="number"
                    value={costMonthlyDelta}
                    onChange={(e) => setCostMonthlyDelta(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono font-bold text-slate-700 mb-1">Expected Revenue Impact (%)</label>
                  <input
                    type="number"
                    value={revImpact}
                    onChange={(e) => setRevImpact(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Rationale and strategic notes..."
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 font-bold text-white hover:bg-blue-700 cursor-pointer"
                >
                  Add Custom Lever
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
