import React, { useState, useEffect } from 'react';
import { 
  DigitalTwin, 
  StrategicDecision, 
  SimulationResult, 
  MonteCarloResult, 
  InvestorDiligence, 
  ChatMessage, 
  HeartbeatEvent 
} from './types/twin';
import { INITIAL_TWINS, INITIAL_HEARTBEAT_LOGS, PRESET_DECISIONS } from './data/initialTwins';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { TwinHealthGauges } from './components/dashboard/TwinHealthGauges';
import { FinancialCharts } from './components/dashboard/FinancialCharts';
import { LiveHeartbeat } from './components/dashboard/LiveHeartbeat';
import { RiskRadar } from './components/dashboard/RiskRadar';
import { DecisionBuilder } from './components/simulator/DecisionBuilder';
import { ComparisonView } from './components/simulator/ComparisonView';
import { MonteCarloView } from './components/montecarlo/MonteCarloView';
import { InvestorView } from './components/investor/InvestorView';
import { CopilotView } from './components/copilot/CopilotView';
import { TwinSettings } from './components/settings/TwinSettings';
import { CreateTwinModal } from './components/modals/CreateTwinModal';
import { AuthModal } from './components/auth/AuthModal';
import { AuthCenterView } from './components/auth/AuthCenterView';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { LandingPage } from './components/landing/LandingPage';
import { MyStartupView } from './components/startup/MyStartupView';
import { AiReportsView } from './components/reports/AiReportsView';
import { FundingView } from './components/funding/FundingView';
import { AnalyticsView } from './components/analytics/AnalyticsView';

function WorkspaceContent() {
  const { user, logout } = useAuth();
  const [twins, setTwins] = useState<DigitalTwin[]>(INITIAL_TWINS);
  const [activeTwin, setActiveTwin] = useState<DigitalTwin>(INITIAL_TWINS[0]);
  const [activeTab, setActiveTab] = useState<string>('landing');

  // Simulator state
  const [selectedDecisions, setSelectedDecisions] = useState<StrategicDecision[]>([PRESET_DECISIONS[0]]);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  // Monte Carlo state
  const [monteCarloResult, setMonteCarloResult] = useState<MonteCarloResult | null>(null);
  const [isMonteCarloLoading, setIsMonteCarloLoading] = useState(false);

  // Investor Diligence state
  const [investorDiligence, setInvestorDiligence] = useState<InvestorDiligence | null>(null);

  // AI Chat Messages state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init-1',
      sender: 'ai',
      text: `Hello! I am your AI Chief Strategy Officer and Digital Twin Co-Pilot for ${INITIAL_TWINS[0].name}. I have loaded your current financials: $${(INITIAL_TWINS[0].arr / 1000000).toFixed(2)}M ARR, $${(INITIAL_TWINS[0].monthlyBurn / 1000).toFixed(0)}k/mo burn rate, and ${INITIAL_TWINS[0].runwayMonths} months of cash runway. What strategic scenario shall we simulate today?`,
      timestamp: 'Just now',
      suggestedActions: [
        `Simulate raising pricing by 35%`,
        `Run 100 Monte Carlo stress test trials`,
        `Calculate Series A Valuation & Dilution`
      ]
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Heartbeat logs
  const [heartbeatEvents, setHeartbeatEvents] = useState<HeartbeatEvent[]>(INITIAL_HEARTBEAT_LOGS);

  // Modal controls
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCreatingTwin, setIsCreatingTwin] = useState(false);

  // Fetch Twins from backend on mount
  useEffect(() => {
    fetch('/api/twins')
      .then((res) => res.json())
      .then((data) => {
        if (data.twins && data.twins.length > 0) {
          setTwins(data.twins);
          setActiveTwin(data.twins[0]);
        }
      })
      .catch((err) => console.warn('Using local preset twins fallback:', err));
  }, []);

  // Fetch investor diligence and latest saved simulation when twin changes
  useEffect(() => {
    if (activeTwin) {
      fetch(`/api/twins/${activeTwin.id}/investor-readiness`)
        .then((res) => res.json())
        .then((data) => {
          if (data.investorDiligence) setInvestorDiligence(data.investorDiligence);
        })
        .catch(() => {});

      fetch(`/api/twins/${activeTwin.id}/simulations`)
        .then((res) => res.json())
        .then((data) => {
          if (data.simulations && data.simulations.length > 0) {
            setSimulationResult(data.simulations[0]);
          }
        })
        .catch(() => {});
    }
  }, [activeTwin]);

  // Handle Twin Selection
  const handleSelectTwin = (twin: DigitalTwin) => {
    setActiveTwin(twin);
    setSimulationResult(null);
    setMonteCarloResult(null);
    setChatMessages([
      {
        id: 'msg-' + Date.now(),
        sender: 'ai',
        text: `Switched Digital Twin to ${twin.name}. Current telemetry: ARR=$${(twin.arr / 1000000).toFixed(2)}M, Burn=$${(twin.monthlyBurn / 1000).toFixed(0)}k/mo, Runway=${twin.runwayMonths} months. Ready for strategic simulation.`,
        timestamp: 'Just now',
        suggestedActions: [
          `Simulate growth strategy for ${twin.name}`,
          `Run Monte Carlo risk model`,
          `Review Cap Table & Investor Readiness`
        ]
      }
    ]);
  };

  // Toggle Decision in Simulator Stack
  const handleToggleDecision = (decision: StrategicDecision) => {
    if (selectedDecisions.some((d) => d.id === decision.id)) {
      setSelectedDecisions(selectedDecisions.filter((d) => d.id !== decision.id));
    } else {
      setSelectedDecisions([...selectedDecisions, decision]);
    }
  };

  const handleAddCustomDecision = (decision: StrategicDecision) => {
    setSelectedDecisions([...selectedDecisions, decision]);
  };

  const handleRemoveDecision = (id: string) => {
    setSelectedDecisions(selectedDecisions.filter((d) => d.id !== id));
  };

  // RUN SIMULATION (POST /api/twins/:id/simulate)
  const handleRunSimulation = async (customPrompt?: string) => {
    setIsSimulating(true);
    try {
      const res = await fetch(`/api/twins/${activeTwin.id}/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          decisions: selectedDecisions,
          customPrompt
        })
      });
      const data = await res.json();
      if (data.simulationResult) {
        setSimulationResult(data.simulationResult);
        
        setHeartbeatEvents((prev) => [
          {
            id: 'hb-sim-' + Date.now(),
            timestamp: 'Just now',
            type: 'simulation_run',
            title: `Simulation Branch Executed (${selectedDecisions.length} Decisions)`,
            message: `Projected ARR shifts to $${(data.simulationResult.simulatedMetrics.arr / 1000000).toFixed(2)}M with ${data.simulationResult.simulatedMetrics.runwayMonths} mo runway buffer.`,
            impactBadge: `ARR ${data.simulationResult.deltaMetrics.arrPercent >= 0 ? '+' : ''}${data.simulationResult.deltaMetrics.arrPercent}%`,
            severity: 'success'
          },
          ...prev
        ]);
      }
    } catch (err) {
      console.error('Simulation failed:', err);
    } finally {
      setIsSimulating(false);
    }
  };

  // RUN MONTE CARLO (POST /api/twins/:id/monte-carlo)
  const handleRunMonteCarlo = async () => {
    setIsMonteCarloLoading(true);
    try {
      const res = await fetch(`/api/twins/${activeTwin.id}/monte-carlo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (data.monteCarloResult) {
        setMonteCarloResult(data.monteCarloResult);
      }
    } catch (err) {
      console.error('Monte Carlo failed:', err);
    } finally {
      setIsMonteCarloLoading(false);
    }
  };

  // SEND CHAT MESSAGE (POST /api/twins/:id/chat)
  const handleSendChatMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: 'msg-usr-' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const updatedMessages = [...chatMessages, userMsg];
    setChatMessages(updatedMessages);
    setIsChatLoading(true);

    try {
      const res = await fetch(`/api/twins/${activeTwin.id}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          chatHistory: updatedMessages.slice(-6)
        })
      });
      const data = await res.json();
      const aiMsg: ChatMessage = {
        id: 'msg-ai-' + Date.now(),
        sender: 'ai',
        text: data.reply || 'Analyzing financial twin telemetry...',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: data.suggestedActions
      };
      setChatMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setIsChatLoading(false);
    }
  };

  // CREATE NEW DIGITAL TWIN (POST /api/twins)
  const handleCreateTwin = async (newTwinData: Partial<DigitalTwin>) => {
    setIsCreatingTwin(true);
    try {
      const res = await fetch('/api/twins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTwinData)
      });
      const data = await res.json();
      if (data.twin) {
        setTwins([data.twin, ...twins]);
        setActiveTwin(data.twin);
        setIsCreateModalOpen(false);
      }
    } catch (err) {
      console.error('Create twin error:', err);
    } finally {
      setIsCreatingTwin(false);
    }
  };

  // UPDATE TWIN (PUT /api/twins/:id)
  const handleUpdateTwin = async (updatedTwin: DigitalTwin) => {
    try {
      const res = await fetch(`/api/twins/${updatedTwin.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTwin)
      });
      const data = await res.json();
      if (data.twin) {
        setActiveTwin(data.twin);
        setTwins(twins.map((t) => (t.id === data.twin.id ? data.twin : t)));
      }
    } catch (err) {
      console.error('Update twin error:', err);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      
      {/* LANDING PAGE VIEW */}
      {activeTab === 'landing' ? (
        <LandingPage
          onLaunchApp={() => setActiveTab('dashboard')}
          onSimulateNow={() => setActiveTab('simulator')}
        />
      ) : (
        <>
          {/* Background Immersive Auroras */}
          <div className="aurora bg-blue-300/30 -top-40 -left-20 pointer-events-none"></div>
          <div className="aurora bg-purple-300/30 -bottom-40 -right-20 pointer-events-none"></div>
          <div className="aurora bg-cyan-300/30 top-1/2 left-1/3 pointer-events-none"></div>

          {/* Top Glass Navbar */}
          <Navbar
            twins={twins}
            activeTwin={activeTwin}
            onSelectTwin={handleSelectTwin}
            onOpenCreateModal={() => setIsCreateModalOpen(true)}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            user={user}
            onLogout={logout}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
          />

          {/* Main Workspace Layout */}
          <div className="relative z-10 mx-auto flex max-w-7xl flex-col md:flex-row gap-0 pb-12">
            
            {/* Left Sidebar Navigation */}
            <Sidebar
              activeTab={activeTab}
              onChangeTab={setActiveTab}
              twin={activeTwin}
            />

            {/* Center Content View Canvas */}
            <main className="flex-1 p-4 lg:p-6 min-w-0">
              
              {/* TAB 1: DASHBOARD & ENTERPRISE TELEMETRY */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6 animate-in fade-in">
                  <TwinHealthGauges
                    twin={activeTwin}
                    onOpenSimulator={() => setActiveTab('simulation')}
                  />
                  <FinancialCharts twin={activeTwin} />
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <RiskRadar
                      risks={activeTwin.riskFactors || []}
                      onOpenSimulator={() => setActiveTab('simulation')}
                    />
                    <LiveHeartbeat events={heartbeatEvents} />
                  </div>
                </div>
              )}

              {/* TAB 2: MY STARTUP */}
              {activeTab === 'mystartup' && (
                <MyStartupView twin={activeTwin} />
              )}

              {/* TAB 3: SIMULATION / WHAT-IF DECISION ENGINE */}
              {(activeTab === 'simulation' || activeTab === 'simulator') && (
                <div className="space-y-6 animate-in fade-in">
                  <DecisionBuilder
                    activeTwin={activeTwin}
                    selectedDecisions={selectedDecisions}
                    onToggleDecision={handleToggleDecision}
                    onAddCustomDecision={handleAddCustomDecision}
                    onRemoveDecision={handleRemoveDecision}
                    onRunSimulation={handleRunSimulation}
                    isSimulating={isSimulating}
                  />

                  {simulationResult ? (
                    <ComparisonView
                      simulationResult={simulationResult}
                      activeTwin={activeTwin}
                    />
                  ) : (
                    <div className="glass rounded-3xl p-8 text-center electric-glow bg-white border border-slate-200">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-200">
                        <span className="text-xl">⚡</span>
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-slate-900 uppercase font-mono">
                        NO SIMULATION BRANCH ACTIVE
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 max-w-md mx-auto">
                        Select decision levers above and click <strong className="text-blue-600">RUN SIMULATION</strong> to generate 4-quarter projected ARR, Runway, and Valuation deltas.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: AI REPORTS */}
              {activeTab === 'aireports' && (
                <AiReportsView twin={activeTwin} />
              )}

              {/* TAB 5: FUNDING */}
              {activeTab === 'funding' && (
                <FundingView twin={activeTwin} />
              )}

              {/* TAB 6: INVESTORS */}
              {(activeTab === 'investors' || activeTab === 'investor') && (
                <div className="space-y-6 animate-in fade-in">
                  <InvestorView
                    investorDiligence={investorDiligence}
                    activeTwin={activeTwin}
                  />
                </div>
              )}

              {/* TAB 7: ANALYTICS */}
              {activeTab === 'analytics' && (
                <AnalyticsView twin={activeTwin} />
              )}

              {/* TAB 8: MONTE CARLO RISK ENGINE */}
              {activeTab === 'montecarlo' && (
                <div className="space-y-6 animate-in fade-in">
                  <MonteCarloView
                    monteCarloResult={monteCarloResult}
                    activeTwin={activeTwin}
                    onRunMonteCarlo={handleRunMonteCarlo}
                    isLoading={isMonteCarloLoading}
                  />
                </div>
              )}

              {/* TAB 5: AI STRATEGY CO-PILOT CHAT */}
              {activeTab === 'copilot' && (
                <div className="space-y-6 animate-in fade-in">
                  <CopilotView
                    activeTwin={activeTwin}
                    messages={chatMessages}
                    onSendMessage={handleSendChatMessage}
                    isLoading={isChatLoading}
                  />
                </div>
              )}

              {/* TAB 6: AUTH & SECURITY HUB */}
              {activeTab === 'auth' && (
                <AuthCenterView />
              )}

              {/* TAB 7: TWIN SETTINGS & ASSUMPTIONS */}
              {activeTab === 'settings' && (
                <div className="space-y-6 animate-in fade-in">
                  <TwinSettings
                    twin={activeTwin}
                    onUpdateTwin={handleUpdateTwin}
                  />
                </div>
              )}

            </main>

          </div>

          {/* Footer System Status Bar */}
          <footer className="fixed bottom-0 left-0 right-0 z-40 h-9 border-t border-slate-200 bg-white/90 backdrop-blur-md flex items-center justify-between px-6 text-[10px] font-mono text-slate-600 uppercase tracking-widest shadow-xs">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-blue-600 font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                NODES CONNECTED: 14,202
              </span>
              <span className="hidden sm:inline">LATENCY: 4ms</span>
            </div>
            <div className="flex gap-6">
              <span className="hidden md:inline">MARKET VOLATILITY: STABLE</span>
              <span>MODEL CONFIDENCE: 99.2%</span>
              <span className="text-purple-600 font-bold">NEXORA AI</span>
            </div>
          </footer>
        </>
      )}

      {/* Modals */}
      <CreateTwinModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateTwin={handleCreateTwin}
        isCreating={isCreatingTwin}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <WorkspaceContent />
    </AuthProvider>
  );
}
