import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { INITIAL_TWINS, PRESET_DECISIONS } from "./src/data/initialTwins";
import { DigitalTwin, StrategicDecision, SimulationResult, MonteCarloResult, InvestorDiligence, MonthlyFinancialPoint } from "./src/types/twin";
import { 
  connectMongoDB, 
  getDatabaseStatus, 
  getAllTwinsService, 
  createTwinService, 
  updateTwinService, 
  deleteTwinService, 
  saveSimulationService, 
  getSimulationsService, 
  saveChatMessageService, 
  getChatHistoryService 
} from "./src/server/db/mongodb";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize DB Engine on server boot
connectMongoDB().catch((err) => {
  console.warn("Initial DB boot warning:", err);
});

// Helper to get Gemini AI instance safely
function getGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// -------------------------------------------------------------
// API ROUTES
// -------------------------------------------------------------

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", appName: "Nexora AI", timestamp: new Date().toISOString() });
});

// GET Database Statistics & Mongo Status
app.get("/api/database/stats", (req, res) => {
  res.json(getDatabaseStatus());
});

// POST Connect to Custom MongoDB Compass / Atlas URI
app.post("/api/database/connect", async (req, res) => {
  const { mongoURI } = req.body;
  if (!mongoURI) {
    return res.status(400).json({ success: false, message: "mongoURI is required" });
  }
  const result = await connectMongoDB(mongoURI);
  res.json({ ...result, status: getDatabaseStatus() });
});

// Auth endpoints (Mock JWT enterprise login)
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = {
    id: "user-ceo-01",
    name: email?.split("@")[0] ? email.split("@")[0].toUpperCase() : "CEO Founder",
    email: email || "ceo@startup.ai",
    role: "Founder & CEO",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
  };
  const token = "jwt_mock_token_twin_" + Date.now();
  res.json({ user, token });
});

app.get("/api/auth/me", (req, res) => {
  res.json({
    user: {
      id: "user-ceo-01",
      name: "Alex Vance",
      email: "alex@digitaltwin.ai",
      role: "Founder & CEO",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
    }
  });
});

// GET all Digital Twins
app.get("/api/twins", async (req, res) => {
  const twins = await getAllTwinsService();
  res.json({ twins });
});

// GET single Twin by ID
app.get("/api/twins/:id", async (req, res) => {
  const twins = await getAllTwinsService();
  const twin = twins.find(t => t.id === req.params.id);
  if (!twin) {
    return res.status(404).json({ error: "Digital Twin not found" });
  }
  res.json({ twin });
});

// CREATE new Digital Twin
app.post("/api/twins", async (req, res) => {
  const body = req.body;
  
  const mrr = Number(body.mrr) || 50000;
  const arr = mrr * 12;
  const grossMargin = Number(body.grossMargin) || 80;
  const monthlyBurn = Number(body.monthlyBurn) || 40000;
  const currentCapital = Number(body.currentCapital) || 600000;
  const cac = Number(body.cac) || 1500;
  const ltv = Number(body.ltv) || 12000;
  const runwayMonths = monthlyBurn > 0 ? Number((currentCapital / monthlyBurn).toFixed(1)) : 36.0;
  const ltvCacRatio = cac > 0 ? Number((ltv / cac).toFixed(1)) : 8.0;

  let newTwin: DigitalTwin = {
    id: "twin-" + Date.now().toString(36),
    name: body.name || "NextGen Startup AI",
    tagline: body.tagline || "Autonomous SaaS & Predictive Intelligence Engine",
    industry: body.industry || "SaaS",
    stage: body.stage || "Seed",
    businessModel: body.businessModel || "B2B SaaS",
    healthScore: 80,
    mrr,
    arr,
    arrGrowthMoM: Number(body.arrGrowthMoM) || 10,
    grossMargin,
    monthlyBurn,
    currentCapital,
    runwayMonths,
    cac,
    ltv,
    ltvCacRatio,
    churnRateMoM: Number(body.churnRateMoM) || 2.0,
    teamSize: Number(body.teamSize) || 8,
    activeCustomers: Number(body.activeCustomers) || 60,
    tam: Number(body.tam) || 10000000000,
    sam: Number(body.sam) || 1500000000,
    som: Number(body.som) || 100000000,
    valuation: Number(body.valuation) || 8000000,
    investorReadinessScore: 78,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    riskFactors: [
      {
        category: "Cash Flow",
        severity: runwayMonths < 12 ? "high" : "medium",
        title: "Capital Runway Management",
        description: `Current capital provides ${runwayMonths} months of burn buffer.`,
        mitigation: "Focus on net revenue retention and cost optimization before next raise."
      }
    ],
    historicalFinancials: Array.from({ length: 6 }).map((_, i) => {
      const idx = 6 - i;
      const factor = 1 - (idx * 0.08);
      return {
        month: `M-${idx}`,
        mrr: Math.round(mrr * factor),
        arr: Math.round(arr * factor),
        revenue: Math.round(mrr * factor),
        expenses: Math.round(monthlyBurn + (mrr * factor * 0.2)),
        cashBalance: Math.round(currentCapital + (monthlyBurn * idx)),
        activeCustomers: Math.round(body.activeCustomers * factor),
        churnRate: 2.0,
        cac
      };
    })
  };

  // If Gemini is available, refine tagline and risks using AI
  const ai = getGeminiAI();
  if (ai) {
    try {
      const prompt = `Analyze this startup profile and generate a 1-sentence strategic summary and 2 risk factors.
Startup Name: ${newTwin.name}
Industry: ${newTwin.industry}
Stage: ${newTwin.stage}
ARR: $${newTwin.arr}
Burn Rate: $${newTwin.monthlyBurn}/mo
Runway: ${newTwin.runwayMonths} months
LTV/CAC: ${newTwin.ltvCacRatio}x

Respond in strict JSON with schema:
{
  "refinedTagline": "string",
  "healthScore": number (0-100),
  "risks": [
    {
      "category": "Cash Flow" | "Market & Product" | "Customer Retention" | "Team & Execution" | "Regulatory",
      "severity": "low" | "medium" | "high" | "critical",
      "title": "string",
      "description": "string",
      "mitigation": "string"
    }
  ]
}`;
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (parsed.refinedTagline) newTwin.tagline = parsed.refinedTagline;
        if (parsed.healthScore) newTwin.healthScore = Math.min(100, Math.max(20, parsed.healthScore));
        if (parsed.risks && Array.isArray(parsed.risks)) newTwin.riskFactors = parsed.risks;
      }
    } catch (err) {
      console.warn("AI Twin enrichment failed, using default structure:", err);
    }
  }

  await createTwinService(newTwin);
  res.status(201).json({ twin: newTwin });
});

// UPDATE Digital Twin
app.put("/api/twins/:id", async (req, res) => {
  const updated = await updateTwinService(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ error: "Digital Twin not found" });
  }
  res.json({ twin: updated });
});

// DELETE Digital Twin
app.delete("/api/twins/:id", async (req, res) => {
  await deleteTwinService(req.params.id);
  res.json({ success: true, message: "Twin deleted" });
});

// -------------------------------------------------------------
// DECISION SIMULATOR ENGINE (/api/twins/:id/simulate)
// -------------------------------------------------------------
app.post("/api/twins/:id/simulate", async (req, res) => {
  const twins = await getAllTwinsService();
  const twin = twins.find(t => t.id === req.params.id);
  if (!twin) {
    return res.status(404).json({ error: "Twin not found" });
  }

  const { decisions, customPrompt }: { decisions: StrategicDecision[]; customPrompt?: string } = req.body;
  const appliedDecisions = decisions || [];

  // Deterministic baseline calculations
  let totalCostOneTime = 0;
  let totalCostMonthlyDelta = 0;
  let aggregateRevenueImpactPct = 0;
  let aggregateCACDeltaPct = 0;
  let aggregateChurnDeltaPct = 0;

  appliedDecisions.forEach(dec => {
    totalCostOneTime += dec.costOneTime || 0;
    totalCostMonthlyDelta += dec.costMonthlyDelta || 0;
    aggregateRevenueImpactPct += dec.expectedRevenueImpactMoM || 0;
    aggregateCACDeltaPct += dec.expectedCACDelta || 0;
    aggregateChurnDeltaPct += dec.expectedChurnDelta || 0;
  });

  const baselineArr = twin.arr;
  const baselineBurn = twin.monthlyBurn;
  const baselineCapital = twin.currentCapital;
  const baselineRunway = twin.runwayMonths;

  // New monthly burn = old burn + monthly delta + (one time cost amortized over 6 mo)
  const simulatedBurn = Math.max(5000, baselineBurn + totalCostMonthlyDelta + (totalCostOneTime / 6));
  const simulatedArr = Math.round(baselineArr * (1 + (aggregateRevenueImpactPct / 100)));
  const simulatedMrr = Math.round(simulatedArr / 12);
  const simulatedCapital = Math.max(0, baselineCapital - totalCostOneTime);
  
  // Net cash burn per month = simulatedBurn - simulatedMrr
  const netMonthlyBurn = Math.max(1000, simulatedBurn - (simulatedMrr * (twin.grossMargin / 100)));
  const simulatedRunway = Number((simulatedCapital / netMonthlyBurn).toFixed(1));

  // Simulated Valuation multiple adjustment based on growth + runway
  const growthMultiplier = 1 + (aggregateRevenueImpactPct / 80);
  const runwayFactor = simulatedRunway >= 18 ? 1.15 : (simulatedRunway < 9 ? 0.75 : 1.0);
  const simulatedValuation = Math.round(twin.valuation * growthMultiplier * runwayFactor);

  // Health score recalculation
  let healthDelta = Math.round((aggregateRevenueImpactPct * 0.4) + (simulatedRunway >= 12 ? 8 : -10) - (totalCostMonthlyDelta / 15000));
  const simulatedHealthScore = Math.min(99, Math.max(15, twin.healthScore + healthDelta));

  // Generate 6-quarter / 12-month projected financial curve
  const projections: MonthlyFinancialPoint[] = [];
  let currentArrAcc = baselineArr;
  let currentCashAcc = simulatedCapital;
  
  for (let m = 1; m <= 12; m++) {
    // Ramp up revenue impact over decision timeframe
    const monthGrowthRate = (twin.arrGrowthMoM / 100) + (aggregateRevenueImpactPct / 100 / 12);
    currentArrAcc = Math.round(currentArrAcc * (1 + monthGrowthRate));
    const mrrAcc = Math.round(currentArrAcc / 12);
    const grossRev = mrrAcc * (twin.grossMargin / 100);
    currentCashAcc = Math.max(0, Math.round(currentCashAcc + grossRev - simulatedBurn));
    
    projections.push({
      month: `Q${Math.ceil(m / 3)}-M${m}`,
      mrr: mrrAcc,
      arr: currentArrAcc,
      revenue: mrrAcc,
      expenses: Math.round(simulatedBurn),
      cashBalance: currentCashAcc,
      activeCustomers: Math.round(twin.activeCustomers * (currentArrAcc / baselineArr)),
      churnRate: Math.max(0.3, Number((twin.churnRateMoM + (aggregateChurnDeltaPct / 12)).toFixed(1))),
      cac: Math.max(200, Math.round(twin.cac * (1 + (aggregateCACDeltaPct / 100)))),
      isSimulated: true
    });
  }

  let aiExecutiveSummary = `Simulated execution of ${appliedDecisions.length} strategic decisions shows a net ${aggregateRevenueImpactPct >= 0 ? '+' : ''}${aggregateRevenueImpactPct.toFixed(1)}% ARR inflection reaching $${(simulatedArr/1000000).toFixed(2)}M ARR within 12 months. Runway shifts to ${simulatedRunway} months with a projected post-money valuation benchmark of $${(simulatedValuation/1000000).toFixed(1)}M.`;
  let keyRisksAndTradeoffs = [
    `Monthly burn shifts by ${totalCostMonthlyDelta >= 0 ? '+$' : '-$'}${Math.abs(Math.round(totalCostMonthlyDelta)).toLocaleString()}/mo.`,
    simulatedRunway < 12 ? "CRITICAL: Capital runway drops under 12 months. Fast-track funding round or bridge." : "Capital runway remains healthy (>12 months buffer).",
    `Customer acquisition cost (CAC) shifts by ${aggregateCACDeltaPct >= 0 ? '+' : ''}${aggregateCACDeltaPct}% due to market spend re-allocation.`
  ];
  let strategicRecommendations = [
    "Lock in early enterprise contract pre-commitments before expanding headcount.",
    "Monitor monthly gross margin contribution per tier to ensure GPU/server overhead remains under 20% of MRR.",
    "Utilize current digital twin predictive model during investor pitch meetings to prove capital efficiency."
  ];

  // Try calling Gemini AI for richer insights
  const ai = getGeminiAI();
  if (ai) {
    try {
      const prompt = `You are an elite Venture Capital AI Simulation Engine analyzing a Digital Twin of a startup.
Startup Name: ${twin.name}
Industry: ${twin.industry}
Current State: ARR=$${twin.arr}, Burn=$${twin.monthlyBurn}/mo, Runway=${twin.runwayMonths}mo, Health Score=${twin.healthScore}/100.

Applied Strategic Decisions:
${appliedDecisions.map((d, i) => `${i+1}. ${d.title}: ${d.description} (Cost: $${d.costOneTime} one-time, $${d.costMonthlyDelta}/mo, Rev impact: ${d.expectedRevenueImpactMoM}%)`).join("\n")}
${customPrompt ? `User Strategic Prompt: "${customPrompt}"` : ""}

Simulated Math Output:
- Projected ARR: $${simulatedArr}
- Projected Monthly Burn: $${simulatedBurn}
- Projected Runway: ${simulatedRunway} months
- Projected Valuation: $${simulatedValuation}
- Projected Health Score: ${simulatedHealthScore}/100

Generate a high-stakes executive simulation report in strict JSON:
{
  "aiExecutiveSummary": "Detailed 2-3 sentence strategic synthesis of this digital twin simulation scenario.",
  "keyRisksAndTradeoffs": ["Risk/Tradeoff 1", "Risk/Tradeoff 2", "Risk/Tradeoff 3"],
  "strategicRecommendations": ["Actionable Rec 1", "Actionable Rec 2", "Actionable Rec 3"],
  "confidenceScore": number (60-98)
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (parsed.aiExecutiveSummary) aiExecutiveSummary = parsed.aiExecutiveSummary;
        if (parsed.keyRisksAndTradeoffs && Array.isArray(parsed.keyRisksAndTradeoffs)) keyRisksAndTradeoffs = parsed.keyRisksAndTradeoffs;
        if (parsed.strategicRecommendations && Array.isArray(parsed.strategicRecommendations)) strategicRecommendations = parsed.strategicRecommendations;
      }
    } catch (err) {
      console.warn("Gemini simulation enrichment fallback:", err);
    }
  }

  const result: SimulationResult = {
    id: "sim-" + Date.now().toString(36),
    twinId: twin.id,
    timestamp: new Date().toISOString(),
    decisionsApplied: appliedDecisions,
    baselineMetrics: {
      arr: baselineArr,
      runwayMonths: baselineRunway,
      healthScore: twin.healthScore,
      valuation: twin.valuation,
      burnRate: baselineBurn
    },
    simulatedMetrics: {
      arr: simulatedArr,
      runwayMonths: simulatedRunway,
      healthScore: simulatedHealthScore,
      valuation: simulatedValuation,
      burnRate: simulatedBurn
    },
    deltaMetrics: {
      arrPercent: Number((((simulatedArr - baselineArr) / baselineArr) * 100).toFixed(1)),
      runwayMonths: Number((simulatedRunway - baselineRunway).toFixed(1)),
      healthScore: simulatedHealthScore - twin.healthScore,
      valuationPercent: Number((((simulatedValuation - twin.valuation) / twin.valuation) * 100).toFixed(1)),
      burnRateDelta: simulatedBurn - baselineBurn
    },
    projections,
    aiExecutiveSummary,
    keyRisksAndTradeoffs,
    strategicRecommendations,
    confidenceInterval: {
      low: Math.round(simulatedArr * 0.82),
      mid: simulatedArr,
      high: Math.round(simulatedArr * 1.25)
    }
  };

  await saveSimulationService(result);

  res.json({ simulationResult: result });
});

// GET saved simulations for a twin
app.get("/api/twins/:id/simulations", async (req, res) => {
  const twinSims = await getSimulationsService(req.params.id);
  res.json({ simulations: twinSims });
});

// -------------------------------------------------------------
// MONTE CARLO STRESS TEST ENGINE (/api/twins/:id/monte-carlo)
// -------------------------------------------------------------
app.post("/api/twins/:id/monte-carlo", async (req, res) => {
  const twins = await getAllTwinsService();
  const twin = twins.find(t => t.id === req.params.id);
  if (!twin) {
    return res.status(404).json({ error: "Twin not found" });
  }

  const months = 12;
  const p10BearCase: MonthlyFinancialPoint[] = [];
  const p50BaseCase: MonthlyFinancialPoint[] = [];
  const p90BullCase: MonthlyFinancialPoint[] = [];

  let bearArr = twin.arr;
  let baseArr = twin.arr;
  let bullArr = twin.arr;

  let bearCash = twin.currentCapital;
  let baseCash = twin.currentCapital;
  let bullCash = twin.currentCapital;

  let surviveCount12M = 0;
  let surviveCount24M = 0;
  const TOTAL_RUNS = 100;

  for (let m = 1; m <= months; m++) {
    // Bear case: higher churn (+2.5%), lower growth (3% MoM)
    bearArr = Math.round(bearArr * 1.03);
    const bearMrr = Math.round(bearArr / 12);
    bearCash = Math.max(0, Math.round(bearCash + (bearMrr * (twin.grossMargin / 100)) - (twin.monthlyBurn * 1.15)));
    p10BearCase.push({
      month: `M${m}`,
      mrr: bearMrr,
      arr: bearArr,
      revenue: bearMrr,
      expenses: Math.round(twin.monthlyBurn * 1.15),
      cashBalance: bearCash,
      activeCustomers: Math.round(twin.activeCustomers * (bearArr / twin.arr)),
      churnRate: twin.churnRateMoM + 2.0,
      cac: Math.round(twin.cac * 1.35)
    });

    // Base case: baseline growth (12% MoM)
    baseArr = Math.round(baseArr * (1 + (twin.arrGrowthMoM / 100)));
    const baseMrr = Math.round(baseArr / 12);
    baseCash = Math.max(0, Math.round(baseCash + (baseMrr * (twin.grossMargin / 100)) - twin.monthlyBurn));
    p50BaseCase.push({
      month: `M${m}`,
      mrr: baseMrr,
      arr: baseArr,
      revenue: baseMrr,
      expenses: twin.monthlyBurn,
      cashBalance: baseCash,
      activeCustomers: Math.round(twin.activeCustomers * (baseArr / twin.arr)),
      churnRate: twin.churnRateMoM,
      cac: twin.cac
    });

    // Bull case: hyper growth (22% MoM), viral expansion
    bullArr = Math.round(bullArr * 1.22);
    const bullMrr = Math.round(bullArr / 12);
    bullCash = Math.max(0, Math.round(bullCash + (bullMrr * (twin.grossMargin / 100)) - (twin.monthlyBurn * 0.9)));
    p90BullCase.push({
      month: `M${m}`,
      mrr: bullMrr,
      arr: bullArr,
      revenue: bullMrr,
      expenses: Math.round(twin.monthlyBurn * 0.9),
      cashBalance: bullCash,
      activeCustomers: Math.round(twin.activeCustomers * (bullArr / twin.arr)),
      churnRate: Math.max(0.4, twin.churnRateMoM - 0.8),
      cac: Math.round(twin.cac * 0.75)
    });
  }

  // Calculate survival across 100 random normal trials
  for (let r = 0; r < TOTAL_RUNS; r++) {
    const randomGrowthFactor = 0.8 + (Math.random() * 0.6); // 80% to 140%
    const randomBurnFactor = 0.85 + (Math.random() * 0.4); // 85% to 125%
    let trialCash = twin.currentCapital;
    let trialArr = twin.arr;
    let survived12 = true;
    let survived24 = true;

    for (let m = 1; m <= 24; m++) {
      trialArr = trialArr * (1 + ((twin.arrGrowthMoM / 100) * randomGrowthFactor));
      const trialMrr = trialArr / 12;
      trialCash += (trialMrr * (twin.grossMargin / 100)) - (twin.monthlyBurn * randomBurnFactor);
      if (trialCash <= 0) {
        if (m <= 12) survived12 = false;
        survived24 = false;
        break;
      }
    }
    if (survived12) surviveCount12M++;
    if (survived24) surviveCount24M++;
  }

  const monteCarloResult: MonteCarloResult = {
    runsCount: TOTAL_RUNS,
    p10BearCase,
    p50BaseCase,
    p90BullCase,
    survivalProbability12M: surviveCount12M,
    survivalProbability24M: surviveCount24M,
    medianRunwayMonths: twin.runwayMonths,
    volatilityMetrics: {
      churnVariance: 1.4,
      viralGrowthMultiplier: 1.35,
      macroRiskFactor: 0.18
    }
  };

  res.json({ monteCarloResult });
});

// -------------------------------------------------------------
// INVESTOR DILIGENCE & VALUATION (/api/twins/:id/investor-readiness)
// -------------------------------------------------------------
app.get("/api/twins/:id/investor-readiness", async (req, res) => {
  const twins = await getAllTwinsService();
  const twin = twins.find(t => t.id === req.params.id);
  if (!twin) {
    return res.status(404).json({ error: "Twin not found" });
  }

  // Multiples valuation vs DCF
  const multipleX = twin.industry === "SaaS" ? 12 : (twin.industry === "FinTech" ? 14 : 10);
  const valuationMultiple = Math.round(twin.arr * multipleX);
  const valuationDCF = Math.round(valuationMultiple * 0.92);
  const recommendedValuation = Math.round((valuationMultiple + valuationDCF) / 2);

  const recommendedTargetRaise = Math.round(twin.monthlyBurn * 18);
  const nextRoundName = twin.stage === "Pre-Seed" ? "Seed Round" : (twin.stage === "Seed" ? "Series A" : "Series B");

  const investorDiligence: InvestorDiligence = {
    overallReadinessScore: twin.investorReadinessScore,
    valuationDCF,
    valuationMultiple,
    recommendedValuation,
    recommendedFundingRound: nextRoundName,
    recommendedTargetRaise,
    capTable: [
      { shareholder: "Founders & Executive Team", role: "Founders", equityPercent: 62.5, shares: 6250000, investedAmount: 150000 },
      { shareholder: "Apex Seed Ventures", role: "Lead Investor", equityPercent: 20.0, shares: 2000000, investedAmount: 1500000 },
      { shareholder: "Angel Syndicate", role: "Angels", equityPercent: 7.5, shares: 750000, investedAmount: 500000 },
      { shareholder: "Employee Stock Option Pool (ESOP)", role: "Option Pool", equityPercent: 10.0, shares: 1000000, investedAmount: 0 }
    ],
    dilutionScenario: {
      roundName: nextRoundName,
      targetRaise: recommendedTargetRaise,
      preMoneyValuation: recommendedValuation,
      postMoneyValuation: recommendedValuation + recommendedTargetRaise,
      newInvestorEquityPercent: Number(((recommendedTargetRaise / (recommendedValuation + recommendedTargetRaise)) * 100).toFixed(1)),
      founderDilutionPercent: Number((62.5 * (1 - (recommendedTargetRaise / (recommendedValuation + recommendedTargetRaise)))).toFixed(1))
    },
    redFlags: twin.riskFactors.map(r => ({
      issue: r.title,
      impact: r.description,
      recommendation: r.mitigation,
      severity: r.severity === "critical" || r.severity === "high" ? "high" : "medium"
    })),
    greenFlags: [
      { highlight: `LTV/CAC ratio of ${twin.ltvCacRatio}x`, whyInvestorsLoveIt: "Top-decile unit economics showing capital-efficient customer acquisition." },
      { highlight: `Gross Margin at ${twin.grossMargin}%`, whyInvestorsLoveIt: "High software margin profile ready for venture scaling." },
      { highlight: `Predictable B2B recurring growth (+${twin.arrGrowthMoM}% MoM)`, whyInvestorsLoveIt: "Demonstrated product-market fit with low customer churn." }
    ]
  };

  res.json({ investorDiligence });
});

// -------------------------------------------------------------
// AI STRATEGIC CO-PILOT CHAT (/api/twins/:id/chat)
// -------------------------------------------------------------
app.post("/api/twins/:id/chat", async (req, res) => {
  const twins = await getAllTwinsService();
  const twin = twins.find(t => t.id === req.params.id);
  if (!twin) {
    return res.status(404).json({ error: "Twin not found" });
  }

  const { message, chatHistory } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const ai = getGeminiAI();
  if (ai) {
    try {
      const systemInstruction = `You are the Digital Twin AI Co-Pilot & Virtual Chief Strategy Officer for ${twin.name}.
Startup Profile:
- Industry: ${twin.industry}
- Stage: ${twin.stage}
- Business Model: ${twin.businessModel}
- ARR: $${twin.arr.toLocaleString()} ($${twin.mrr.toLocaleString()} MRR, +${twin.arrGrowthMoM}% MoM)
- Burn Rate: $${twin.monthlyBurn.toLocaleString()}/mo
- Cash Runway: ${twin.runwayMonths} months ($${twin.currentCapital.toLocaleString()} Cash)
- LTV/CAC: ${twin.ltvCacRatio}x (CAC: $${twin.cac}, LTV: $${twin.ltv})
- Valuation: $${twin.valuation.toLocaleString()}
- Health Score: ${twin.healthScore}/100

You provide sharp, quantitative, venture-grade strategic advice. Keep responses concise, structured, bold, and focused on business decision impact. Suggest 2 concrete next actions at the end.`;

      const contents = [
        ...(chatHistory || []).map((m: any) => `${m.sender === "user" ? "User" : "AI Twin Advisor"}: ${m.text}`),
        `User: ${message}`
      ].join("\n");

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction
        }
      });

      const replyText = response.text || "Analyzing digital twin parameters...";
      const responsePayload = {
        reply: replyText,
        suggestedActions: [
          `Simulate pricing change for ${twin.name}`,
          `Run 100-scenario Monte Carlo stress test`,
          `Calculate Series A valuation & dilution`
        ]
      };

      await saveChatMessageService(twin.id, message, replyText);

      return res.json(responsePayload);
    } catch (err) {
      console.warn("Gemini chat fallback:", err);
    }
  }

  // Fallback response if Gemini AI key is not configured or fails
  const replyText = `[Digital Twin Engine Output for ${twin.name}]: Based on your current ARR ($${(twin.arr/1000).toFixed(0)}k) and ${twin.runwayMonths} months runway, my recommendation is to prioritize net revenue expansion with high LTV/CAC (>3.0x). If you run a decision simulation on pricing or hiring, we can quantify the precise multi-quarter runway delta.`;
  
  await saveChatMessageService(twin.id, message, replyText);

  res.json({
    reply: replyText,
    suggestedActions: [
      `Simulate $30k/mo marketing spend boost`,
      `Stress-test 100 Monte Carlo scenarios`,
      `Review Cap Table & Investor Diligence`
    ]
  });
});

// GET saved chat history for a twin
app.get("/api/twins/:id/chat", async (req, res) => {
  const history = await getChatHistoryService(req.params.id);
  res.json({ history });
});

// -------------------------------------------------------------
// VITE MIDDLEWARE SETUP FOR DEV / STATIC SERVING FOR PRODUCTION
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const initialPort = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  const host = process.env.HOST || "0.0.0.0";

  function listen(portToTry: number) {
    const server = app.listen(portToTry, host, () => {
      console.log(`\n  🚀 Nexora AI Server running smoothly!`);
      console.log(`  ➜  Local:   http://localhost:${portToTry}/`);
      console.log(`  ➜  Network: http://127.0.0.1:${portToTry}/\n`);
    });

    server.on("error", (err: any) => {
      if (err.code === "EADDRINUSE") {
        console.warn(`⚠️ Port ${portToTry} is in use. Trying port ${portToTry + 1}...`);
        listen(portToTry + 1);
      } else {
        console.error("Server error:", err);
      }
    });
  }

  listen(initialPort);
}

startServer();
