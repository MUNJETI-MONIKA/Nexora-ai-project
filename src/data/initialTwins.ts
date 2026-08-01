import { DigitalTwin, StrategicDecision, HeartbeatEvent } from '../types/twin';

export const INITIAL_TWINS: DigitalTwin[] = [
  {
    id: 'twin-saasify-01',
    name: 'SaaSify AI',
    tagline: 'Autonomous B2B AI Workflow Automation Engine for Enterprise Operations',
    industry: 'SaaS',
    stage: 'Seed',
    businessModel: 'B2B SaaS',
    healthScore: 84,
    mrr: 120000, // $120k MRR
    arr: 1440000, // $1.44M ARR
    arrGrowthMoM: 12.5, // 12.5% MoM
    grossMargin: 82,
    monthlyBurn: 68000,
    currentCapital: 1250000, // $1.25M Cash
    runwayMonths: 18.4,
    cac: 1850,
    ltv: 18400,
    ltvCacRatio: 9.9,
    churnRateMoM: 1.8,
    teamSize: 14,
    activeCustomers: 142,
    tam: 18000000000, // $18B
    sam: 2400000000, // $2.4B
    som: 180000000, // $180M
    valuation: 14500000, // $14.5M Valuation
    investorReadinessScore: 88,
    createdAt: '2026-01-15T08:00:00Z',
    updatedAt: '2026-07-24T18:30:00Z',
    riskFactors: [
      {
        category: 'Cash Flow',
        severity: 'medium',
        title: 'GPU Compute Infrastructure Overhead',
        description: 'Server inference costs scaling faster than tiered plan price floors.',
        mitigation: 'Implement prompt caching layer and migrate heavy models to quantized edge nodes.'
      },
      {
        category: 'Customer Retention',
        severity: 'low',
        title: 'Middle-Market Net Retention',
        description: 'Seats tier limits causing friction at 50-100 employee company accounts.',
        mitigation: 'Introduce automated seat expansion triggers with usage-based overage credits.'
      },
      {
        category: 'Market & Product',
        severity: 'medium',
        title: 'Incumbent AI Assistant Plugins',
        description: 'Major CRM platforms shipping native workflow features.',
        mitigation: 'Double down on deep multi-system cross-API orchestration connectors.'
      }
    ],
    historicalFinancials: [
      { month: 'M-6', mrr: 72000, arr: 864000, revenue: 72000, expenses: 110000, cashBalance: 1680000, activeCustomers: 88, churnRate: 2.2, cac: 2100 },
      { month: 'M-5', mrr: 81000, arr: 972000, revenue: 81000, expenses: 118000, cashBalance: 1610000, activeCustomers: 98, churnRate: 2.0, cac: 2000 },
      { month: 'M-4', mrr: 90000, arr: 1080000, revenue: 90000, expenses: 124000, cashBalance: 1530000, activeCustomers: 108, churnRate: 1.9, cac: 1950 },
      { month: 'M-3', mrr: 100000, arr: 1200000, revenue: 100000, expenses: 130000, cashBalance: 1440000, activeCustomers: 119, churnRate: 1.8, cac: 1900 },
      { month: 'M-2', mrr: 110000, arr: 1320000, revenue: 110000, expenses: 135000, cashBalance: 1345000, activeCustomers: 130, churnRate: 1.8, cac: 1880 },
      { month: 'M-1', mrr: 120000, arr: 1440000, revenue: 120000, expenses: 138000, cashBalance: 1250000, activeCustomers: 142, churnRate: 1.8, cac: 1850 }
    ]
  },
  {
    id: 'twin-healthpulse-02',
    name: 'HealthPulse MedTech',
    tagline: 'Continuous AI Remote Patient Monitoring & Biometric Predictive Analytics',
    industry: 'HealthTech',
    stage: 'Seed',
    businessModel: 'Enterprise License',
    healthScore: 71,
    mrr: 45000,
    arr: 540000,
    arrGrowthMoM: 7.2,
    grossMargin: 68,
    monthlyBurn: 92000,
    currentCapital: 980000,
    runwayMonths: 10.6,
    cac: 12400,
    ltv: 88000,
    ltvCacRatio: 7.1,
    churnRateMoM: 0.9,
    teamSize: 11,
    activeCustomers: 28,
    tam: 32000000000,
    sam: 4100000000,
    som: 320000000,
    valuation: 7800000,
    investorReadinessScore: 74,
    createdAt: '2026-02-01T10:00:00Z',
    updatedAt: '2026-07-24T18:30:00Z',
    riskFactors: [
      {
        category: 'Cash Flow',
        severity: 'high',
        title: 'Runway Under 11 Months',
        description: 'Current burn rate requires Series A closing or cash preservation pivot before Q1 next year.',
        mitigation: 'Accelerate enterprise pilot conversions and cut uncommitted marketing spend.'
      },
      {
        category: 'Regulatory',
        severity: 'high',
        title: 'FDA Class II Software Audit Cycle',
        description: 'Validation timelines can delay hospital network expansion deals by 60 days.',
        mitigation: 'Engage regulatory consultant for expedited clinical data submission.'
      }
    ],
    historicalFinancials: [
      { month: 'M-6', mrr: 28000, arr: 336000, revenue: 28000, expenses: 112000, cashBalance: 1420000, activeCustomers: 18, churnRate: 1.1, cac: 14000 },
      { month: 'M-5', mrr: 31000, arr: 372000, revenue: 31000, expenses: 115000, cashBalance: 1330000, activeCustomers: 20, churnRate: 1.0, cac: 13500 },
      { month: 'M-4', mrr: 35000, arr: 420000, revenue: 35000, expenses: 118000, cashBalance: 1240000, activeCustomers: 22, churnRate: 1.0, cac: 13000 },
      { month: 'M-3', mrr: 38000, arr: 456000, revenue: 38000, expenses: 122000, cashBalance: 1150000, activeCustomers: 24, churnRate: 0.9, cac: 12800 },
      { month: 'M-2', mrr: 41000, arr: 492000, revenue: 41000, expenses: 125000, cashBalance: 1060000, activeCustomers: 26, churnRate: 0.9, cac: 12600 },
      { month: 'M-1', mrr: 45000, arr: 540000, revenue: 45000, expenses: 128000, cashBalance: 980000, activeCustomers: 28, churnRate: 0.9, cac: 12400 }
    ]
  },
  {
    id: 'twin-finsync-03',
    name: 'FinSync Embedded API',
    tagline: 'Real-Time Multi-Rail Payment Settlement & Compliance Infrastructure',
    industry: 'FinTech',
    stage: 'Series A',
    businessModel: 'Usage-Based API',
    healthScore: 92,
    mrr: 310000,
    arr: 3720000,
    arrGrowthMoM: 18.2,
    grossMargin: 89,
    monthlyBurn: 115000,
    currentCapital: 4600000,
    runwayMonths: 40.0,
    cac: 4200,
    ltv: 64000,
    ltvCacRatio: 15.2,
    churnRateMoM: 0.6,
    teamSize: 26,
    activeCustomers: 310,
    tam: 65000000000,
    sam: 8200000000,
    som: 620000000,
    valuation: 42000000,
    investorReadinessScore: 95,
    createdAt: '2025-11-10T12:00:00Z',
    updatedAt: '2026-07-24T18:30:00Z',
    riskFactors: [
      {
        category: 'Regulatory',
        severity: 'medium',
        title: 'Cross-Border Money Transmitter Licensing',
        description: 'New EU banking guidelines require local compliance bonding in 3 member states.',
        mitigation: 'Partner with authorized local sponsor banks under umbrella licenses.'
      }
    ],
    historicalFinancials: [
      { month: 'M-6', mrr: 180000, arr: 2160000, revenue: 180000, expenses: 260000, cashBalance: 5300000, activeCustomers: 190, churnRate: 0.8, cac: 4800 },
      { month: 'M-5', mrr: 205000, arr: 2460000, revenue: 205000, expenses: 275000, cashBalance: 5150000, activeCustomers: 215, churnRate: 0.7, cac: 4600 },
      { month: 'M-4', mrr: 232000, arr: 2784000, revenue: 232000, expenses: 290000, cashBalance: 5010000, activeCustomers: 240, churnRate: 0.7, cac: 4500 },
      { month: 'M-3', mrr: 258000, arr: 3096000, revenue: 258000, expenses: 310000, cashBalance: 4880000, activeCustomers: 265, churnRate: 0.6, cac: 4400 },
      { month: 'M-2', mrr: 284000, arr: 3408000, revenue: 284000, expenses: 335000, cashBalance: 4740000, activeCustomers: 288, churnRate: 0.6, cac: 4300 },
      { month: 'M-1', mrr: 310000, arr: 3720000, revenue: 310000, expenses: 350000, cashBalance: 4600000, activeCustomers: 310, churnRate: 0.6, cac: 4200 }
    ]
  },
  {
    id: 'twin-ecoscale-04',
    name: 'EcoScale Carbon Ledger',
    tagline: 'Scope 1-3 AI Automated Supply Chain Carbon Accounting & Tax Credits',
    industry: 'CleanTech',
    stage: 'Pre-Seed',
    businessModel: 'B2B SaaS',
    healthScore: 64,
    mrr: 18000,
    arr: 216000,
    arrGrowthMoM: 14.0,
    grossMargin: 75,
    monthlyBurn: 32000,
    currentCapital: 280000,
    runwayMonths: 8.75,
    cac: 2800,
    ltv: 19000,
    ltvCacRatio: 6.78,
    churnRateMoM: 2.5,
    teamSize: 5,
    activeCustomers: 22,
    tam: 12000000000,
    sam: 1400000000,
    som: 90000000,
    valuation: 3200000,
    investorReadinessScore: 68,
    createdAt: '2026-03-01T14:00:00Z',
    updatedAt: '2026-07-24T18:30:00Z',
    riskFactors: [
      {
        category: 'Cash Flow',
        severity: 'critical',
        title: 'Tight Cash Buffer (<9 Months)',
        description: 'Pre-Seed capital ending Q1 2027. Immediate bridge round or seed raise needed.',
        mitigation: 'Prepare investor room with digital twin predictive models and target $750k SAFE.'
      }
    ],
    historicalFinancials: [
      { month: 'M-6', mrr: 7000, arr: 84000, revenue: 7000, expenses: 32000, cashBalance: 410000, activeCustomers: 9, churnRate: 3.0, cac: 3200 },
      { month: 'M-5', mrr: 9000, arr: 108000, revenue: 9000, expenses: 33000, cashBalance: 382000, activeCustomers: 11, churnRate: 2.8, cac: 3100 },
      { month: 'M-4', mrr: 11000, arr: 132000, revenue: 11000, expenses: 34000, cashBalance: 355000, activeCustomers: 14, churnRate: 2.7, cac: 3000 },
      { month: 'M-3', mrr: 13000, arr: 156000, revenue: 13000, expenses: 35000, cashBalance: 330000, activeCustomers: 16, churnRate: 2.6, cac: 2950 },
      { month: 'M-2', mrr: 15000, arr: 180000, revenue: 15000, expenses: 36000, cashBalance: 305000, activeCustomers: 19, churnRate: 2.5, cac: 2900 },
      { month: 'M-1', mrr: 18000, arr: 216000, revenue: 18000, expenses: 37000, cashBalance: 280000, activeCustomers: 22, churnRate: 2.5, cac: 2800 }
    ]
  }
];

export const PRESET_DECISIONS: StrategicDecision[] = [
  {
    id: 'dec-pricing-1',
    title: 'Pivot to Enterprise Usage Tier (+35% ACV)',
    category: 'pricing',
    description: 'Raise contract price floors by 35% with custom SLAs, dedicated security compliance, and priority inference channels.',
    costOneTime: 15000,
    costMonthlyDelta: 2000,
    expectedRevenueImpactMoM: 18.5,
    expectedCACDelta: 12.0,
    expectedChurnDelta: -0.4,
    timeToImpactMonths: 2,
    confidenceScore: 88
  },
  {
    id: 'dec-marketing-1',
    title: 'Scale Outbound LinkedIn & Developer Growth ($30k/mo)',
    category: 'marketing',
    description: 'Launch automated developer relations campaign, sponsor key tech podcasts, and run targeted account-based marketing.',
    costOneTime: 10000,
    costMonthlyDelta: 30000,
    expectedRevenueImpactMoM: 22.0,
    expectedCACDelta: -15.0,
    expectedChurnDelta: -0.2,
    timeToImpactMonths: 1,
    confidenceScore: 82
  },
  {
    id: 'dec-hiring-1',
    title: 'Hire 2 Senior ML Infrastructure Engineers',
    category: 'hiring',
    description: 'Expand core AI platform team to build self-hosted custom fine-tuned models and reduce cloud GPU dependencies.',
    costOneTime: 25000,
    costMonthlyDelta: 28000,
    expectedRevenueImpactMoM: 10.0,
    expectedCACDelta: -5.0,
    expectedChurnDelta: -0.8,
    timeToImpactMonths: 3,
    confidenceScore: 91
  },
  {
    id: 'dec-expansion-1',
    title: 'Expand into European Market (EU Data Residency)',
    category: 'expansion',
    description: 'Set up Frankfurt data center nodes, GDPR certification, and local sales representative in London.',
    costOneTime: 65000,
    costMonthlyDelta: 18000,
    expectedRevenueImpactMoM: 28.0,
    expectedCACDelta: 20.0,
    expectedChurnDelta: -0.3,
    timeToImpactMonths: 4,
    confidenceScore: 78
  },
  {
    id: 'dec-cost-1',
    title: 'Optimize AI Cloud Token Costs (-30% Burn)',
    category: 'operations',
    description: 'Deploy aggressive model response caching, context window compression, and fallback to quantized small language models.',
    costOneTime: 8000,
    costMonthlyDelta: -16000, // Cost savings!
    expectedRevenueImpactMoM: 0.0,
    expectedCACDelta: 0.0,
    expectedChurnDelta: 0.0,
    timeToImpactMonths: 1,
    confidenceScore: 95
  }
];

export const INITIAL_HEARTBEAT_LOGS: HeartbeatEvent[] = [
  {
    id: 'hb-1',
    timestamp: 'Just now',
    type: 'simulation_run',
    title: 'Nexora AI Synchronized',
    message: 'Neural model state refreshed. Financial delta updated with +12.5% MoM ARR trajectory.',
    impactBadge: 'Health 84/100',
    severity: 'success'
  },
  {
    id: 'hb-2',
    timestamp: '2 mins ago',
    type: 'ai_insight',
    title: 'LTV/CAC Efficiency Optimal',
    message: 'LTV/CAC ratio holding at 9.9x. Customer payback period currently 2.8 months.',
    impactBadge: 'Efficiency +14%',
    severity: 'info'
  },
  {
    id: 'hb-3',
    timestamp: '15 mins ago',
    type: 'market_signal',
    title: 'Inference Cost Threshold Warning',
    message: 'GPU compute costs reached $12,400 this month due to expanded enterprise tenant queries.',
    impactBadge: 'Burn Alert',
    severity: 'warning'
  },
  {
    id: 'hb-4',
    timestamp: '1 hour ago',
    type: 'metric_shift',
    title: 'Investor Diligence Index',
    message: 'Cap table clean. DCF valuation benchmarked at $14.5M pre-money.',
    impactBadge: 'Readiness 88%',
    severity: 'success'
  }
];
