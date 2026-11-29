import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  WifiOff,
  Languages,
  Volume2,
  Ticket,
  QrCode,
  ShieldCheck,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function BentoGridSection() {
  // 3D Tilt calculation for the Holographic Pass
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-y / 12);
    setRotateY(x / 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <section className="py-28 bg-concourse relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-pitch/10 border border-pitch/30 text-pitch-light mb-3">
            <Layers size={12} className="text-pitch" />
            <span>Next-Gen Stadium Innovations</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-display uppercase tracking-wider text-white mb-3">
            Architected For <span className="stadium-title">Uncompromising Scale</span>
          </h2>
          <p className="text-floodlight/60 max-w-xl mx-auto text-sm sm:text-base">
            Every layer designed to withstand 6.5 million attendees across 3 host nations with zero downtime.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-5">
          {/* Bento Item 1: 3D Holographic Pass (Spans 5 columns on desktop) */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1000 }}
            className="md:col-span-3 lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-white/15 flex flex-col justify-between relative overflow-hidden group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-signal-amber font-bold">
                Smart Digital Pass
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-pitch/20 text-pitch-light border border-pitch/30">
                BIOMETRIC FAST-TRACK
              </span>
            </div>

            {/* 3D Tilting Card */}
            <motion.div
              animate={{ rotateX, rotateY }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="my-4 p-5 rounded-2xl relative overflow-hidden border border-white/20 shadow-2xl"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(16,185,129,0.15) 50%, rgba(232,163,61,0.12) 100%)',
              }}
            >
              {/* Foil Shimmer effect */}
              <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(45deg, transparent 20%, rgba(255,255,255,0.4) 50%, transparent 80%)',
                }}
              />

              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-white/50 block">
                    FIFA World Cup 2026™
                  </span>
                  <span className="font-display font-black text-xl text-white">
                    VIP ACCESS PASS
                  </span>
                </div>
                <Ticket size={24} className="text-pitch-light" />
              </div>

              <div className="grid grid-cols-3 gap-2 my-4 text-xs font-mono">
                <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-[8px] text-white/40 block">SEAT</span>
                  <span className="font-bold text-white">Sec 104 · Row 4</span>
                </div>
                <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-[8px] text-white/40 block">GATE</span>
                  <span className="font-bold text-pitch-light">Gate 3 (East)</span>
                </div>
                <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-[8px] text-white/40 block">ACCESS</span>
                  <span className="font-bold text-signal-amber">All-Inclusive</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <QrCode size={36} className="text-white/80" />
                  <div className="text-[9px] font-mono text-white/40 leading-tight">
                    <span>NFC TAP ACTIVE</span>
                    <br />
                    <span>SECURE WC26 TOKEN</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold text-pitch-light">
                  TAP TO NAVIGATE &rarr;
                </span>
              </div>
            </motion.div>

            <div>
              <h3 className="text-lg font-bold text-white mb-1">
                Zero-Friction Turnstile Authentication
              </h3>
              <p className="text-xs text-floodlight/60 leading-relaxed font-medium">
                Integrated offline mobile NFC credential passes fans through turnstiles in under 0.8
                seconds without paper tickets or barcode lag.
              </p>
            </div>
          </div>

          {/* Bento Item 2: Offline Resilient Mesh (Spans 4 columns) */}
          <div className="md:col-span-3 lg:col-span-4 glass-card p-6 sm:p-8 rounded-3xl border border-white/15 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-away-red/15 border border-away-red/30 flex items-center justify-center text-away-red mb-5">
                <WifiOff size={22} />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-away-red font-bold block mb-1">
                Zero Network Blackout
              </span>
              <h3 className="text-xl font-black font-display uppercase tracking-wide text-white mb-2">
                Offline PWA & Local Concourse Cache
              </h3>
              <p className="text-xs sm:text-sm text-floodlight/70 leading-relaxed font-medium">
                When 80,000 spectators congest local cell towers, StadiumPulse switches to cached
                service workers and low-energy stadium beacons. Wayfinding, emergency exits, and medical
                hotlines never fail.
              </p>
            </div>

            <div className="mt-6 p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-white/50">Fallback Availability:</span>
              <span className="text-pitch-light font-bold">100% Guaranteed</span>
            </div>
          </div>

          {/* Bento Item 3: Multilingual RAG Voice (Spans 3 columns) */}
          <div className="md:col-span-3 lg:col-span-3 glass-card p-6 sm:p-8 rounded-3xl border border-white/15 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-assist-blue/15 border border-assist-blue/30 flex items-center justify-center text-assist-blue mb-5">
                <Languages size={22} />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-assist-blue font-bold block mb-1">
                Trilingual Real-time AI
              </span>
              <h3 className="text-xl font-black font-display uppercase tracking-wide text-white mb-2">
                Neural Voice in EN · ES · HI
              </h3>
              <p className="text-xs text-floodlight/70 leading-relaxed font-medium">
                Voice recognition and synthesized multilingual voice navigation adapted for noisy
                stadium crowds with contextual FIFA terminology.
              </p>
            </div>

            <div className="mt-6 flex gap-1.5 font-mono text-[10px]">
              <span className="px-2 py-1 rounded bg-white/10 text-white font-bold">English 🇬🇧</span>
              <span className="px-2 py-1 rounded bg-white/10 text-white font-bold">Español 🇪🇸</span>
              <span className="px-2 py-1 rounded bg-white/10 text-white font-bold">हिंदी 🇮🇳</span>
            </div>
          </div>

          {/* Bento Item 4: Acoustic Roar Telemetry (Spans 7 columns) */}
          <div className="md:col-span-3 lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-white/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-signal-amber font-bold">
                  Acoustic Atmosphere Sensors
                </span>
                <span className="text-xs font-mono font-bold text-signal-amber flex items-center gap-1.5">
                  <Volume2 size={14} /> LIVE STADIUM SOUNDSTAGE
                </span>
              </div>
              <h3 className="text-2xl font-black font-display uppercase tracking-wide text-white mb-2">
                Decibel Roar Mapping & Sensory Protection
              </h3>
              <p className="text-xs sm:text-sm text-floodlight/70 leading-relaxed font-medium mb-6">
                Array microphones across stadium tiers measure live decibel intensity, auto-detecting
                goal celebrations and notifying sensory-sensitive fans when noise exceeds safe
                thresholds.
              </p>
            </div>

            {/* Equalizer animation */}
            <div className="p-4 rounded-2xl bg-black/50 border border-white/10">
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-white/50">Current Pitch Decibels:</span>
                <span className="font-bold text-signal-amber">104.8 dB (Goal Roar Level)</span>
              </div>
              <div className="flex items-end gap-1.5 h-12">
                {[45, 60, 85, 95, 75, 90, 100, 80, 65, 88, 92, 70, 85, 98, 60, 75, 90, 84].map(
                  (val, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [`${val * 0.4}%`, `${val}%`, `${val * 0.6}%`] }}
                      transition={{
                        duration: 1.2 + (i % 4) * 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="flex-1 rounded-sm"
                      style={{
                        backgroundColor: val >= 90 ? '#E8A33D' : val >= 75 ? '#10b981' : '#3B7EC2',
                      }}
                    />
                  )
                )}
              </div>
            </div>
          </div>

          {/* Bento Item 5: FIFA Safety Code Certification (Spans 5 columns) */}
          <div className="md:col-span-3 lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-white/15 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-pitch/15 border border-pitch/30 flex items-center justify-center text-pitch-light mb-5">
                <ShieldCheck size={24} />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-pitch-light font-bold block mb-1">
                Global Compliance
              </span>
              <h3 className="text-2xl font-black font-display uppercase tracking-wide text-white mb-2">
                FIFA Stadium Safety Code Certified
              </h3>
              <p className="text-xs sm:text-sm text-floodlight/70 leading-relaxed font-medium">
                Tested and verified against international emergency evacuation protocols, crowd crush
                prevention standards, and ADA/Universal accessibility compliance.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-[10px] font-mono text-white/50">AUDITED FOR 2026 VENUES</span>
              <Link
                to="/ops"
                className="text-pitch-light font-mono font-bold uppercase tracking-wider hover:underline flex items-center gap-1"
              >
                Inspect Telemetry <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
