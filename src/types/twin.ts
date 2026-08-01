export interface RiskFactor {
  category: 'Cash Flow' | 'Market & Product' | 'Customer Retention' | 'Team & Execution' | 'Regulatory';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  mitigation: string;
}

export interface MonthlyFinancialPoint {
  month: string;
  mrr: number;
  arr: number;
  revenue: number;
  expenses: number;
  cashBalance: number;
  activeCustomers: number;
  churnRate: number;
  cac: number;
  isSimulated?: boolean;
}

export interface StrategicDecision {
  id: string;
  title: string;
  category: 'pricing' | 'marketing' | 'hiring' | 'product' | 'expansion' | 'fundraising' | 'operations';
  description: string;
  costOneTime: number;
  costMonthlyDelta: number;
  expectedRevenueImpactMoM: number; // percentage e.g. +15 or -5
  expectedCACDelta: number; // percentage
  expectedChurnDelta: number; // percentage point
  timeToImpactMonths: number;
  confidenceScore: number;
  status?: 'draft' | 'simulated' | 'applied';
}

export interface DigitalTwin {
  id: string;
  name: string;
  tagline: string;
  industry: 'SaaS' | 'FinTech' | 'HealthTech' | 'CleanTech' | 'Consumer AI' | 'E-Commerce' | 'Hardware';
  stage: 'Pre-Seed' | 'Seed' | 'Series A' | 'Series B' | 'Bootstrapped';
  businessModel: 'B2B SaaS' | 'Usage-Based API' | 'Marketplace' | 'Freemium B2C' | 'Enterprise License';
  healthScore: number; // 0-100
  mrr: number;
  arr: number;
  arrGrowthMoM: number;
  grossMargin: number;
  monthlyBurn: number;
  currentCapital: number;
  runwayMonths: number;
  cac: number;
  ltv: number;
  ltvCacRatio: number;
  churnRateMoM: number;
  teamSize: number;
  activeCustomers: number;
  tam: number;
  sam: number;
  som: number;
  valuation: number;
  investorReadinessScore: number;
  createdAt: string;
  updatedAt: string;
  riskFactors: RiskFactor[];
  historicalFinancials: MonthlyFinancialPoint[];
}

export interface SimulationResult {
  id: string;
  twinId: string;
  timestamp: string;
  decisionsApplied: StrategicDecision[];
  baselineMetrics: {
    arr: number;
    runwayMonths: number;
    healthScore: number;
    valuation: number;
    burnRate: number;
  };
  simulatedMetrics: {
    arr: number;
    runwayMonths: number;
    healthScore: number;
    valuation: number;
    burnRate: number;
  };
  deltaMetrics: {
    arrPercent: number;
    runwayMonths: number;
    healthScore: number;
    valuationPercent: number;
    burnRateDelta: number;
  };
  projections: MonthlyFinancialPoint[];
  aiExecutiveSummary: string;
  keyRisksAndTradeoffs: string[];
  strategicRecommendations: string[];
  confidenceInterval: {
    low: number;
    mid: number;
    high: number;
  };
}

export interface MonteCarloResult {
  runsCount: number;
  p10BearCase: MonthlyFinancialPoint[];
  p50BaseCase: MonthlyFinancialPoint[];
  p90BullCase: MonthlyFinancialPoint[];
  survivalProbability12M: number;
  survivalProbability24M: number;
  medianRunwayMonths: number;
  volatilityMetrics: {
    churnVariance: number;
    viralGrowthMultiplier: number;
    macroRiskFactor: number;
  };
}

export interface CapTableItem {
  shareholder: string;
  role: string;
  equityPercent: number;
  shares: number;
  investedAmount: number;
}

export interface DilutionScenario {
  roundName: string;
  targetRaise: number;
  preMoneyValuation: number;
  postMoneyValuation: number;
  newInvestorEquityPercent: number;
  founderDilutionPercent: number;
}

export interface InvestorDiligence {
  overallReadinessScore: number;
  valuationDCF: number;
  valuationMultiple: number;
  recommendedValuation: number;
  recommendedFundingRound: string;
  recommendedTargetRaise: number;
  capTable: CapTableItem[];
  dilutionScenario: DilutionScenario;
  redFlags: {
    issue: string;
    impact: string;
    recommendation: string;
    severity: 'low' | 'medium' | 'high';
  }[];
  greenFlags: {
    highlight: string;
    whyInvestorsLoveIt: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'system';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
}

export interface HeartbeatEvent {
  id: string;
  timestamp: string;
  type: 'metric_shift' | 'simulation_run' | 'ai_insight' | 'market_signal' | 'system_alert';
  title: string;
  message: string;
  impactBadge?: string;
  severity?: 'info' | 'success' | 'warning' | 'danger';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'Founder & CEO' | 'Venture Capital Partner' | 'Chief Financial Officer' | 'Strategy Lead';
  avatarUrl?: string;
}
