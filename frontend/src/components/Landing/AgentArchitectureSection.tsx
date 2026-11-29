import { useState } from 'react';
import {
  BrainCircuit,
  Navigation,
  Accessibility,
  ShieldAlert,
  Zap,
  Cpu,
  Clock,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

const AGENTS = [
  {
    id: 'vigil',
    name: 'Vigil-1',
    role: 'Crowd Density & Surge Prediction',
    icon: BrainCircuit,
    color: '#10b981',
    latency: '42ms',
    accuracy: '99.4%',
    engine: 'Vision-Transformer + Temporal LSTM',
    headline: 'Predicts concourse bottlenecks 15 minutes before they happen.',
    details:
      'Continuously ingests multi-camera optical flow, turnstile badge transactions, and sensor matrices across all 12 gates to anticipate crowd density spikes and prevent dangerous crowding.',
    sampleLog: [
      'T-00:15: Surge pattern detected at Gate 7 South Concourse (+18% flow rate).',
      'T-00:12: Running spatial density simulation across 4 contiguous turnstile banks.',
      'T-00:08: Emitting bottleneck risk warning to Ops Orchestrator.',
      'T-00:00: Predicted peak successfully mitigated via early diversion.',
    ],
  },
  {
    id: 'path',
    name: 'Path-AI',
    role: 'Dynamic Adaptive Wayfinding',
    icon: Navigation,
    color: '#E8A33D',
    latency: '68ms',
    accuracy: '98.9%',
    engine: 'Dynamic Dijkstra + Concourse Mesh',
    headline: 'Real-time turn-by-turn routes that bypass congested stairwells.',
    details:
      'Calculates hyper-personalized routes for 80,000+ simultaneous mobile fans. Automatically reroutes spectators to adjacent gates with wait times under 2 minutes.',
    sampleLog: [
      'Route requested: North Plaza Entrance -> Section 204.',
      'Primary route corridor (Corridor N-2) flagged with 88% foot-traffic load.',
      'Computing alternate pathway via Escalator Bank East-B.',
      'Dispatched step-by-step route to Fan Companion with 4-minute time saving.',
    ],
  },
  {
    id: 'equalizer',
    name: 'Equalizer',
    role: 'Accessibility & Inclusion Companion',
    icon: Accessibility,
    color: '#3B7EC2',
    latency: '55ms',
    accuracy: '99.8%',
    engine: 'Universal Audio-Visual Neural RAG',
    headline: 'Zero-barrier stadium access for wheelchair and sensory-sensitive fans.',
    details:
      'Guides guests requiring priority elevators, tactile paving, sensory-friendly quiet rooms, and multi-lingual sign language services. Operates 24/7 in English, Spanish, and Hindi.',
    sampleLog: [
      'Accessible elevator request: Guest arriving at Gate 4 with mobility voucher.',
      'Unlocking priority elevator override code: ELEV-E4-PRIORITY.',
      'Guiding fan to sensory quiet lounge on Level 1 (Ambient noise: 48 dB).',
      'Hotline stand-by: Access concierge alerted for in-person escort.',
    ],
  },
  {
    id: 'aegis',
    name: 'Aegis-Ops',
    role: 'Autonomous Incident & Dispatch Orchestrator',
    icon: ShieldAlert,
    color: '#C23B3B',
    latency: '94ms',
    accuracy: '99.6%',
    engine: 'Multi-Agent Consensus & Dispatch Engine',
    headline: 'Instant steward rebalancing and emergency medical dispatch.',
    details:
      'Coordinates stadium stewards, paramedics, and security officers in real time. Can automatically trigger multilingual push broadcasts to spectator phones during urgent weather or exit protocols.',
    sampleLog: [
      'Medical emergency beacon activated near Section 118 First Aid.',
      'Deploying Paramedic Squad Delta from Medical Post M1 (ETA: 90 seconds).',
      'Reallocating 4 security stewards from Gate 2 to secure clear passage corridor.',
      'Incident resolved and logged into permanent FIFA safety audit log.',
    ],
  },
];

export function AgentArchitectureSection() {
  const [activeAgent, setActiveAgent] = useState(AGENTS[0]);

  const ActiveIcon = activeAgent.icon;

  return (
    <section className="py-28 bg-concourse relative overflow-hidden">
      {/* Background ambient decorative glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)' }}
        />
        <div className="absolute top-0 left-0 right-0 fifa-divider" />
        <div className="absolute bottom-0 left-0 right-0 fifa-divider" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-pitch/10 border border-pitch/30 text-pitch-light mb-3">
            <Cpu size={12} className="text-pitch" />
            <span>Autonomous Intelligence Core</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-display uppercase tracking-wider text-white mb-4">
            Powered By A <span className="stadium-title">Multi-Agent Swarm</span>
          </h2>
          <p className="text-floodlight/60 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Four specialized autonomous AI agents operate in parallel, processing stadium telemetry in
            sub-100 millisecond cycles to protect fans and maximize operational flow.
          </p>
        </div>

        {/* Interactive Agent Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Agent Selector Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {AGENTS.map((agent) => {
              const Icon = agent.icon;
              const isSelected = activeAgent.id === agent.id;

              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setActiveAgent(agent)}
                  className={`p-4 sm:p-5 rounded-2xl text-left transition-all duration-300 relative border flex items-center justify-between group ${
                    isSelected
                      ? 'bg-white/10 border-pitch shadow-[0_0_25px_rgba(16,185,129,0.25)]'
                      : 'bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105"
                      style={{
                        backgroundColor: `${agent.color}20`,
                        border: `1px solid ${agent.color}40`,
                        color: agent.color,
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-display font-black text-lg text-white tracking-wide">
                          {agent.name}
                        </span>
                        <span
                          className="text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase"
                          style={{
                            backgroundColor: `${agent.color}25`,
                            color: agent.color,
                          }}
                        >
                          {agent.latency}
                        </span>
                      </div>
                      <p className="text-xs text-floodlight/60 font-medium">
                        {agent.role}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    size={18}
                    className={`transition-transform duration-200 ${
                      isSelected ? 'text-pitch-light translate-x-1' : 'text-white/20 group-hover:text-white/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Agent Deep-Dive Terminal */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 border border-white/15 rounded-3xl flex flex-col justify-between shadow-2xl relative overflow-hidden backdrop-blur-xl">
            {/* Top Agent Identity */}
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{
                      backgroundColor: `${activeAgent.color}25`,
                      border: `1px solid ${activeAgent.color}50`,
                      color: activeAgent.color,
                      boxShadow: `0 0 20px ${activeAgent.color}30`,
                    }}
                  >
                    <ActiveIcon size={24} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-signal-amber font-bold">
                        Agent Neural Spec
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-pitch animate-ping" />
                    </div>
                    <h3 className="text-2xl font-black font-display uppercase tracking-wide text-white">
                      {activeAgent.name} · {activeAgent.role}
                    </h3>
                  </div>
                </div>

                {/* Model Engine Pill */}
                <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-mono text-white/70">
                  Engine: <strong className="text-white">{activeAgent.engine}</strong>
                </div>
              </div>

              {/* Headline & Description */}
              <h4 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                {activeAgent.headline}
              </h4>
              <p className="text-xs sm:text-sm text-floodlight/70 leading-relaxed font-medium mb-6">
                {activeAgent.details}
              </p>

              {/* Telemetry Stats Row */}
              <div className="grid grid-cols-3 gap-3 mb-6 font-mono">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="block text-[9px] uppercase tracking-wider text-white/40 mb-1">
                    Inference Latency
                  </span>
                  <span className="text-lg font-black text-pitch-light flex items-center gap-1">
                    <Zap size={14} /> {activeAgent.latency}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="block text-[9px] uppercase tracking-wider text-white/40 mb-1">
                    Predictive Accuracy
                  </span>
                  <span className="text-lg font-black text-signal-amber flex items-center gap-1">
                    <CheckCircle2 size={14} /> {activeAgent.accuracy}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="block text-[9px] uppercase tracking-wider text-white/40 mb-1">
                    Telemetry Ingestion
                  </span>
                  <span className="text-lg font-black text-assist-blue flex items-center gap-1">
                    <Clock size={14} /> 1.2M msg/sec
                  </span>
                </div>
              </div>

              {/* Live Simulated Agent Console */}
              <div className="rounded-2xl bg-black/60 border border-white/10 p-4 font-mono text-xs">
                <div className="flex items-center justify-between text-[10px] text-white/40 mb-2 border-b border-white/10 pb-1.5">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-pitch" /> LIVE TELEMETRY LOG
                  </span>
                  <span>SYNCED TO GATE SENSORS</span>
                </div>
                <div className="space-y-1 text-floodlight/80 text-[11px]">
                  {activeAgent.sampleLog.map((log, i) => (
                    <p key={i} className="leading-relaxed">
                      <span className="text-pitch-light font-bold">&gt;</span> {log}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
