import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Shield,
  Activity,
  Users,
  Volume2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ParticleCanvas } from './ParticleCanvas';

const TOURNAMENT_START = new Date('2026-06-11T12:00:00Z').getTime();

export function HeroSection() {
  const [hudMode, setHudMode] = useState<'fan' | 'ops'>('ops');
  const [liveOccupancy, setLiveOccupancy] = useState(74);
  const [decibels, setDecibels] = useState(102.4);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const heroContainerRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLHeadingElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  // GSAP Entrance Sequence
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(badgeRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.8,
        delay: 0.2,
      })
        .from(
          titleLine1Ref.current,
          {
            opacity: 0,
            y: 40,
            duration: 0.9,
            skewY: 2,
          },
          '-=0.5'
        )
        .from(
          titleLine2Ref.current,
          {
            opacity: 0,
            scale: 0.92,
            duration: 1,
            filter: 'blur(10px)',
          },
          '-=0.6'
        );
    }, heroContainerRef);

    return () => ctx.revert();
  }, []);

  // Countdown timer logic
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      let target = TOURNAMENT_START;
      if (now > TOURNAMENT_START) {
        // Showcase live tournament mode
        const dayOffset = 24 * 60 * 60 * 1000;
        target = now + 3 * dayOffset + 14 * 60 * 60 * 1000 + 22 * 60 * 1000;
      }
      const distance = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Telemetry fluctuation simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveOccupancy((prev) => {
        const delta = (Math.random() - 0.48) * 2;
        return Math.min(96, Math.max(62, Math.round(prev + delta)));
      });
      setDecibels((prev) => +(prev + (Math.random() - 0.5) * 1.5).toFixed(1));
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={heroContainerRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-20 px-4 sm:px-6"
    >
      {/* Interactive Background Particle Constellation */}
      <ParticleCanvas />

      {/* Atmospheric Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[550px] rounded-full blur-[170px]"
          style={{
            background:
              'radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(232,163,61,0.08) 50%, transparent 80%)',
          }}
        />
        <div
          className="absolute -bottom-40 right-10 w-[600px] h-[500px] rounded-full blur-[180px]"
          style={{
            background: 'radial-gradient(circle, rgba(59,126,194,0.14) 0%, transparent 70%)',
          }}
        />
        {/* Subtle grid */}
        <div className="absolute inset-0 eco-grid opacity-30" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col items-center text-center">
        {/* Top FIFA Status Badge */}
        <div ref={badgeRef} className="flex items-center gap-2 mb-6">
          <div className="fifa-badge flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pitch/15 border border-pitch/30 text-pitch-light shadow-[0_0_20px_rgba(16,185,129,0.25)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pitch-light opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pitch" />
            </span>
            <span className="font-mono text-[10px] tracking-widest font-black uppercase">
              FIFA World Cup 2026™ · Neural Autonomous Stadium OS
            </span>
          </div>
        </div>

        {/* Kinetic Main Headline */}
        <h1
          ref={titleLine1Ref}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-display tracking-tight uppercase leading-[0.95] text-white mb-2"
        >
          Feel The Live <span className="text-white/40">Stadium</span>
        </h1>
        <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-display tracking-tighter uppercase leading-[0.9] mb-6">
          <span
            ref={titleLine2Ref}
            className="stadium-title inline-block drop-shadow-[0_0_35px_rgba(16,185,129,0.4)]"
          >
            PULSE
          </span>
        </h2>

        {/* Subtitle */}
        <p className="max-w-2xl text-sm sm:text-base md:text-lg text-floodlight/70 font-medium leading-relaxed mb-8">
          The next-generation autonomous command infrastructure powering 16 FIFA World Cup stadiums.
          Real-time crowd intelligence, adaptive navigation, and mission-critical venue telemetry.
        </p>

        {/* CTA Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-14 w-full sm:w-auto">
          <Link
            to="/fan"
            className="btn-pulse w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm font-black font-mono uppercase tracking-wider flex items-center justify-center gap-2.5 group shadow-[0_0_28px_rgba(16,185,129,0.4)]"
          >
            <span>Launch Fan Companion</span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </Link>

          <Link
            to="/ops"
            className="btn-ghost w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm font-black font-mono uppercase tracking-wider flex items-center justify-center gap-2.5 group border-white/20 hover:border-pitch/40"
          >
            <Shield size={16} className="text-pitch-light group-hover:scale-110 transition-transform" />
            <span>Staff Command Center</span>
          </Link>
        </div>

        {/* Live Match Countdown Strip */}
        <div className="mb-12 flex flex-col items-center">
          <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-signal-amber font-bold mb-3 flex items-center gap-1.5">
            <Clock size={12} className="animate-pulse" />
            Official Tournament Countdown
          </div>
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {Object.entries(timeLeft).map(([unit, value], i) => (
              <div
                key={unit}
                className="glass-card px-3 py-2 sm:px-5 sm:py-3.5 rounded-2xl flex flex-col items-center min-w-[70px] sm:min-w-[90px] border border-white/10"
              >
                <span
                  className="text-2xl sm:text-4xl font-black font-mono"
                  style={{
                    color: i === 3 ? '#E8A33D' : '#10b981',
                    textShadow: `0 0 20px ${i === 3 ? 'rgba(232,163,61,0.4)' : 'rgba(16,185,129,0.4)'}`,
                  }}
                >
                  {value.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-white/40 mt-0.5">
                  {unit}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── INTERACTIVE STADIUM HUD HERO PREVIEW ── */}
        <div className="w-full max-w-4xl glass-card rounded-3xl p-4 sm:p-6 border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.6)] relative overflow-hidden backdrop-blur-xl">
          {/* Top HUD Control Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 flex-wrap gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-pitch animate-ping flex-shrink-0" />
              <div className="text-left leading-none">
                <span className="text-xs font-black font-display uppercase tracking-wider text-white block">
                  MetLife Stadium Digital Twin
                </span>
                <span className="text-[9px] font-mono text-pitch-light font-bold">
                  Telemetry Channel: WC26-NOC-SYNC-LIVE
                </span>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center gap-1 bg-black/60 p-1 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => setHudMode('fan')}
                className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-all flex items-center gap-1.5 ${hudMode === 'fan' ? 'bg-pitch text-white shadow-sm' : 'text-white/50 hover:text-white'}`}
              >
                <Users size={11} />
                <span>Fan View</span>
              </button>
              <button
                type="button"
                onClick={() => setHudMode('ops')}
                className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-all flex items-center gap-1.5 ${hudMode === 'ops' ? 'bg-signal-amber text-black font-black shadow-sm' : 'text-white/50 hover:text-white'}`}
              >
                <Shield size={11} />
                <span>Command NOC</span>
              </button>
            </div>
          </div>

          {/* HUD Body Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5">
            {/* Left: Real-time Venue Pitch Diagram */}
            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="font-mono text-[10px] font-bold text-white/50 uppercase">
                  Sector Heatmap
                </span>
                <span className="font-mono text-[10px] text-pitch-light font-bold">12 GATES SYNCED</span>
              </div>

              {/* Pitch Diagram */}
              <div className="h-32 rounded-xl border border-pitch/30 bg-pitch/10 relative flex items-center justify-center overflow-hidden">
                <div className="w-full h-px bg-pitch/30 absolute" />
                <div className="w-16 h-16 rounded-full border border-pitch/30 absolute" />
                <div className="text-[8px] font-mono font-bold uppercase tracking-widest text-pitch-light">
                  SECTOR CONCOURSE
                </div>

                {/* Gate Points */}
                <div className="absolute top-2 left-6 w-2 h-2 rounded-full bg-pitch animate-pulse" title="Gate 1" />
                <div className="absolute top-2 right-6 w-2 h-2 rounded-full bg-pitch" title="Gate 2" />
                <div className="absolute bottom-2 left-8 w-2 h-2 rounded-full bg-away-red animate-ping" title="Gate 7 (Peak)" />
                <div className="absolute bottom-2 right-8 w-2 h-2 rounded-full bg-signal-amber" title="Gate 6" />
              </div>

              <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-white/60">
                <span>North Stand: Normal</span>
                <span className="text-signal-amber font-bold">South Stand: Heavy</span>
              </div>
            </div>

            {/* Center: Live Telemetry Gauges */}
            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 flex flex-col justify-between">
              <span className="font-mono text-[10px] font-bold text-white/50 uppercase mb-2 block text-left">
                Real-time Stadium Vitals
              </span>

              <div className="space-y-3">
                {/* Occupancy meter */}
                <div>
                  <div className="flex justify-between text-xs mb-1 font-mono">
                    <span className="text-floodlight/70 font-semibold flex items-center gap-1">
                      <Activity size={12} className="text-pitch" /> Turnstile Load
                    </span>
                    <span className="font-black text-white">{liveOccupancy}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${liveOccupancy}%`,
                        backgroundColor: liveOccupancy >= 90 ? '#C23B3B' : liveOccupancy >= 70 ? '#E8A33D' : '#10b981',
                      }}
                    />
                  </div>
                </div>

                {/* Acoustic Decibel Roar meter */}
                <div>
                  <div className="flex justify-between text-xs mb-1 font-mono">
                    <span className="text-floodlight/70 font-semibold flex items-center gap-1">
                      <Volume2 size={12} className="text-signal-amber" /> Crowd Acoustic Roar
                    </span>
                    <span className="font-black text-signal-amber">{decibels} dB</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-pitch via-signal-amber to-away-red transition-all duration-300"
                      style={{ width: `${Math.min(100, (decibels / 120) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/40">Transit Shuttles:</span>
                <span className="text-pitch-light font-bold">48 Active Coaches</span>
              </div>
            </div>

            {/* Right: AI Agent Brain Stream */}
            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 flex flex-col justify-between text-left">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] font-bold text-white/50 uppercase flex items-center gap-1">
                  <Sparkles size={11} className="text-pitch-light" /> Agent Inference Log
                </span>
                <span className="text-[9px] font-mono text-pitch-light bg-pitch/20 px-1.5 py-0.5 rounded font-bold">
                  ONLINE
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/5 font-mono text-[11px] leading-relaxed text-floodlight/80 space-y-1.5">
                <p className="text-pitch-light font-bold">&gt; [Vigil-1]: Gate 7 bottleneck detected (+14% trend).</p>
                <p className="text-white/70">&gt; [Path-AI]: Auto-rerouting fans to Gate 5 & Gate 6.</p>
                <p className="text-signal-amber font-semibold">&gt; [Equalizer]: Elevator 3 priority unlocked.</p>
              </div>

              <div className="mt-2 text-right">
                <Link
                  to={hudMode === 'ops' ? '/ops' : '/fan'}
                  className="text-[10px] font-mono font-bold uppercase tracking-wider text-pitch hover:text-pitch-light inline-flex items-center gap-1 transition-colors"
                >
                  Enter Full {hudMode === 'ops' ? 'Command Center' : 'Fan Portal'} &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
