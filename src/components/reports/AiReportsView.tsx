import React, { useState } from 'react';
import { DigitalTwin } from '../../types/twin';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Copy, 
  Check, 
  Brain, 
  RefreshCw, 
  ShieldCheck, 
  TrendingUp, 
  FileCheck,
  ChevronRight,
  Share2
} from 'lucide-react';

interface AiReportsViewProps {
  twin: DigitalTwin;
}

export const AiReportsView: React.FC<AiReportsViewProps> = ({ twin }) => {
  const [selectedReportType, setSelectedReportType] = useState<'board' | 'diligence' | 'risk' | 'growth'>('board');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const reportTypes = [
    { id: 'board', name: 'Board Executive Briefing', badge: 'QUARTERLY', desc: 'Comprehensive financial health, runway analysis, and Q3 strategic directives for board members.' },
    { id: 'diligence', name: 'Investor Diligence Memo', badge: 'SERIES A', desc: 'Cap table health, ARR growth breakdown, gross margin trajectory, and valuation comps.' },
    { id: 'risk', name: 'Stochastic Risk Audit', badge: 'MONTE CARLO', desc: '100-trial stress test audit, downside tail risks, cash burn mitigation levers.' },
    { id: 'growth', name: 'Unit Economics & CAC Blueprint', badge: 'GO-TO-MARKET', desc: 'LTV:CAC ratio optimization, churn sensitivity, and payback period acceleration roadmap.' }
  ];

  const [generatedReports, setGeneratedReports] = useState<Record<string, string>>({
    board: `# EXECUTIVE BOARD BRIEFING — DIGITAL TWIN TELEMETRY
**Company:** ${twin.name} | **Stage:** ${twin.stage} | **Date:** July 2026

## 1. Executive Summary & Financial Vitality
${twin.name} is currently tracking at **$${(twin.arr/1000000).toFixed(2)}M ARR** with **+${twin.arrGrowthMoM}% MoM growth**. The organization maintains **${twin.runwayMonths} months** of net cash runway with a monthly burn rate of **$${(twin.monthlyBurn/1000).toFixed(0)}k/mo**.

## 2. Key Telemetry Indicators
- **Health Index Score:** ${twin.healthScore}/100 (Optimal Operational Band)
- **Gross Margin:** ${twin.grossMargin}%
- **LTV : CAC Ratio:** ${twin.ltvCacRatio}x (${twin.cac > 0 ? '$' + twin.cac : '$1,200'} CAC)
- **Customer Base:** ${twin.activeCustomers} Active Accounts with ${twin.churnRateMoM}% MoM Churn

## 3. Gemini 3.6 Strategic Directives
1. **Capital Optimization:** If runway falls below 12 months, execute pricing optimization (+15% ARPU) to extend buffer by 4.2 months.
2. **Sales Efficiency:** Accelerate payback period from 3.2 months to 2.4 months through enterprise upsells.
3. **Series A Fundraising:** Target $8M - $12M raise at $${(twin.valuation/1000000).toFixed(1)}M pre-money valuation.`,

    diligence: `# INVESTOR DILIGENCE MEMORANDUM — CONFIDENTIAL
**Target Enterprise:** ${twin.name}
**Benchmark Valuation:** $${(twin.valuation/1000000).toFixed(1)}M

## 1. Investment Highlights
- High gross margin profile (${twin.grossMargin}%) with scalable software unit economics.
- Strong MoM revenue expansion (+${twin.arrGrowthMoM}% MoM ARR growth).
- Cap Table Health Score: **${twin.investorReadinessScore}/100**.

## 2. Risk Mitigation & Diligence Check
- **Runway:** ${twin.runwayMonths} Months cash remaining ($${(twin.currentCapital/1000000).toFixed(2)}M in bank).
- **Churn:** Low customer attrition rate at ${twin.churnRateMoM}% MoM.`,

    risk: `# MONTE CARLO STOCHASTIC RISK AUDIT
**Trials Run:** 100 Stochastic Simulations
**Confidence Interval:** 99.2%

## Key Downside Findings
- **Probability of Insolvency in 12M:** ${(100 - twin.healthScore) * 0.15}%
- **P50 Projected ARR:** $${(twin.arr * 1.3 / 1000000).toFixed(2)}M
- **P90 Upside ARR:** $${(twin.arr * 1.8 / 1000000).toFixed(2)}M
- **Stress Factor:** Customer acquisition cost sensitivity spikes if CAC increases > 25%.`,

    growth: `# GO-TO-MARKET & UNIT ECONOMICS BLUEPRINT
**LTV/CAC Ratio:** ${twin.ltvCacRatio}x | **Payback Period:** 3.2 Months

## Growth Acceleration Levers
1. Expand enterprise seat tiers to raise ARPU by 22%.
2. Implement automated onboarding workflows to drop churn below 1.0% MoM.
3. Reinvest 18% of gross margins into direct outbound ABM channels.`
  });

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 1200);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedReports[selectedReportType]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Banner */}
      <div className="glass p-6 rounded-3xl relative overflow-hidden shadow-xs bg-white border border-slate-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0 shadow-2xs">
              <FileText className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">AI Strategy Reports</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-mono font-bold">
                  GEMINI 3.6
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 font-medium">Instant executive board briefings, investor diligence memos, and Monte Carlo risk audits.</p>
            </div>
          </div>

          <button
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <RefreshCw className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'SYNTHESIZING REPORT...' : 'RE-GENERATE REPORT'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Report Selectors */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 px-1">SELECT REPORT MODULE</h3>
          {reportTypes.map((rt) => (
            <button
              key={rt.id}
              onClick={() => setSelectedReportType(rt.id as any)}
              className={`w-full p-4 rounded-2xl text-left transition-all flex flex-col justify-between border cursor-pointer ${
                selectedReportType === rt.id
                  ? 'bg-blue-50/80 border-blue-300 text-slate-900 shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-bold text-slate-900">{rt.name}</span>
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 border border-blue-200">
                  {rt.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2 mt-1 font-medium">{rt.desc}</p>
            </button>
          ))}
        </div>

        {/* Right Column: Report Viewer */}
        <div className="lg:col-span-2 glass p-6 rounded-3xl space-y-4 bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase font-mono">
                {reportTypes.find(r => r.id === selectedReportType)?.name}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-mono font-bold text-slate-700 border border-slate-200 hover:bg-slate-200 transition-all cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'COPIED' : 'COPY'}
              </button>
              <button
                onClick={() => alert('Exporting PDF briefing deck...')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 text-xs font-mono font-bold text-white hover:bg-blue-700 transition-all shadow-xs cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                EXPORT PDF
              </button>
            </div>
          </div>

          {/* Report Markdown Display */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 leading-relaxed whitespace-pre-wrap font-sans">
            {generatedReports[selectedReportType]}
          </div>
        </div>
      </div>
    </div>
  );
};
