import { useState } from 'react';
import { Sliders, Zap, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const GATES = [
  { id: 'G1', base: 45, stand: 'North' },
  { id: 'G2', base: 38, stand: 'North' },
  { id: 'G3', base: 52, stand: 'East' },
  { id: 'G4', base: 48, stand: 'East' },
  { id: 'G5', base: 60, stand: 'South' },
  { id: 'G6', base: 64, stand: 'South' },
  { id: 'G7', base: 70, stand: 'South' },
  { id: 'G8', base: 35, stand: 'West' },
  { id: 'G9', base: 42, stand: 'West' },
  { id: 'G10', base: 40, stand: 'West' },
  { id: 'G11', base: 46, stand: 'North' },
  { id: 'G12', base: 55, stand: 'East' },
];

export function SimulationPlayground() {
  const [sliderVal, setSliderVal] = useState(68);

  const getMultiplier = (val: number) => val / 50;

  const currentStatus =
    sliderVal >= 90
      ? { label: 'CRITICAL CONGESTION SURGE', color: '#C23B3B', advice: 'Autonomous evacuation and divert to Gate 1, 2, 8 immediately.' }
      : sliderVal >= 75
      ? { label: 'HEAVY FOOT-TRAFFIC WARNING', color: '#E8A33D', advice: 'Rebalance turnstiles G6-G7 and deploy express corridor stewards.' }
      : { label: 'OPTIMAL STADIUM FLOW', color: '#10b981', advice: 'All turnstiles operating within safe green velocity (<3m wait).' };

  return (
    <section className="py-28 bg-concourse-light relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute -bottom-40 right-1/4 w-[600px] h-[500px] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(232,163,61,0.08) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-signal-amber/10 border border-signal-amber/30 text-signal-amber mb-3">
            <Sliders size={12} />
            <span>Interactive Simulator Playground</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-display uppercase tracking-wider text-white mb-3">
            Test The <span className="stadium-title">Neural Crowd Engine</span>
          </h2>
          <p className="text-floodlight/60 max-w-xl mx-auto text-sm">
            Drag the stadium attendance slider to test how StadiumPulse detects surges and re-computes concourse routes in real time.
          </p>
        </div>

        {/* Playground Box */}
        <div className="glass-card p-6 sm:p-10 border border-white/15 rounded-3xl shadow-2xl relative">
          {/* Slider & Presets Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 pb-8 border-b border-white/10">
            {/* Left: Slider */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-white uppercase flex items-center gap-2">
                  <Zap size={14} className="text-signal-amber" /> Stadium Overall Attendance Load
                </span>
                <span
                  className="font-mono text-2xl font-black"
                  style={{ color: currentStatus.color }}
                >
                  {sliderVal}%
                </span>
              </div>

              <input
                type="range"
                min="30"
                max="98"
                value={sliderVal}
                onChange={(e) => setSliderVal(+e.target.value)}
                className="w-full h-3 rounded-lg bg-white/10 appearance-none cursor-pointer accent-pitch"
              />

              <div className="flex justify-between text-[10px] font-mono text-white/40 mt-2 font-bold uppercase">
                <span>30% Normal Pre-match</span>
                <span>65% Kickoff Peak</span>
                <span>98% Surge Alarm</span>
              </div>
            </div>

            {/* Right: Presets */}
            <div className="lg:col-span-5 flex flex-col gap-2">
              <span className="text-[10px] font-mono uppercase font-bold text-white/50 mb-1">
                Simulate Scenario Presets
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Normal (48%)', val: 48 },
                  { label: 'Halftime (76%)', val: 76 },
                  { label: 'Surge (94%)', val: 94 },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setSliderVal(preset.val)}
                    className={`py-2 px-2.5 rounded-xl text-[10px] font-mono font-bold uppercase border transition-all ${
                      sliderVal === preset.val
                        ? 'bg-pitch text-white border-pitch'
                        : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Dynamic 12-Gate Grid */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold uppercase text-white/60">
                Live Simulated Gate Status Matrix (12 Gates)
              </span>
              <span
                className="text-[10px] font-mono font-black uppercase px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: `${currentStatus.color}20`,
                  color: currentStatus.color,
                  border: `1px solid ${currentStatus.color}40`,
                }}
              >
                {currentStatus.label}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              {GATES.map((g) => {
                const computed = Math.min(99, Math.round(g.base * getMultiplier(sliderVal)));
                const gateColor = computed >= 90 ? '#C23B3B' : computed >= 75 ? '#E8A33D' : '#10b981';

                return (
                  <div
                    key={g.id}
                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex flex-col justify-between transition-all duration-300"
                    style={{ borderTop: `3px solid ${gateColor}` }}
                  >
                    <div className="flex justify-between items-center text-[10px] font-mono text-white/50 mb-1">
                      <span className="font-bold text-white">{g.id}</span>
                      <span className="text-[9px] uppercase">{g.stand}</span>
                    </div>

                    <div className="flex items-baseline justify-between mt-2">
                      <span
                        className="text-xl font-black font-mono"
                        style={{ color: gateColor }}
                      >
                        {computed}%
                      </span>
                      <span className="text-[8px] font-mono uppercase text-white/40">load</span>
                    </div>

                    <div className="w-full h-1 rounded-full bg-white/10 mt-2 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${computed}%`, backgroundColor: gateColor }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Decision Output Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: `${currentStatus.color}20`,
                  border: `1px solid ${currentStatus.color}40`,
                  color: currentStatus.color,
                }}
              >
                <Shield size={20} />
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-signal-amber font-bold block">
                  Autonomous Tactical Action
                </span>
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {currentStatus.advice}
                </p>
              </div>
            </div>

            <Link
              to="/ops"
              className="btn-pulse btn-sm whitespace-nowrap flex items-center gap-1.5 self-end sm:self-auto font-mono text-xs"
            >
              <span>Test In Live NOC</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
