import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Navigation, Accessibility, HeartPulse, ShieldAlert, CheckCircle } from 'lucide-react';

export interface GateInfo {
  id: string;
  name: string;
  stand: 'North' | 'East' | 'South' | 'West';
  occupancy: number; // 0-100
  capacity: number;
  accessibility: string[];
  medicalNearby: string;
  x: number; // percentage coordinate 0-100
  y: number; // percentage coordinate 0-100
}

const DEFAULT_GATES: GateInfo[] = [
  { id: 'G1', name: 'Gate 1 — North Main', stand: 'North', occupancy: 42, capacity: 2500, accessibility: ['Ramp', 'Elevator', 'Tactile'], medicalNearby: 'Post M1 (North)', x: 50, y: 12 },
  { id: 'G2', name: 'Gate 2 — North VIP', stand: 'North', occupancy: 35, capacity: 800, accessibility: ['Priority Lane', 'Elevator', 'Hearing Loop'], medicalNearby: 'Post M1 (North)', x: 30, y: 16 },
  { id: 'G3', name: 'Gate 3 — East Fan Zone', stand: 'East', occupancy: 78, capacity: 3000, accessibility: ['Ramp', 'Tactile'], medicalNearby: 'Post M2 (East)', x: 88, y: 35 },
  { id: 'G4', name: 'Gate 4 — East Premium', stand: 'East', occupancy: 54, capacity: 1200, accessibility: ['Elevator', 'Priority Lane'], medicalNearby: 'Post M2 (East)', x: 88, y: 65 },
  { id: 'G5', name: 'Gate 5 — South Family', stand: 'South', occupancy: 62, capacity: 2200, accessibility: ['Baby Care', 'Ramp', 'Audio Guides'], medicalNearby: 'Post M3 (South)', x: 70, y: 88 },
  { id: 'G6', name: 'Gate 6 — South Main', stand: 'South', occupancy: 84, capacity: 3500, accessibility: ['Hearing Loop', 'Sign Lang', 'Elevator'], medicalNearby: 'Medical Center Delta', x: 50, y: 90 },
  { id: 'G7', name: 'Gate 7 — South West', stand: 'South', occupancy: 94, capacity: 2000, accessibility: ['Ramp'], medicalNearby: 'Post M3 (South)', x: 30, y: 88 },
  { id: 'G8', name: 'Gate 8 — West Media', stand: 'West', occupancy: 28, capacity: 600, accessibility: ['High-speed Elevators', 'Ramp'], medicalNearby: 'Post M4 (West)', x: 12, y: 65 },
  { id: 'G9', name: 'Gate 9 — West Concourse', stand: 'West', occupancy: 49, capacity: 2800, accessibility: ['Wheelchair Lifts', 'Sensory Quiet Room'], medicalNearby: 'Post M4 (West)', x: 12, y: 35 },
  { id: 'G10', name: 'Gate 10 — North West', stand: 'North', occupancy: 38, capacity: 1500, accessibility: ['Ramp', 'Braille Signage'], medicalNearby: 'Post M1 (North)', x: 18, y: 22 },
  { id: 'G11', name: 'Gate 11 — North East', stand: 'North', occupancy: 46, capacity: 1800, accessibility: ['Ramp', 'Elevator'], medicalNearby: 'Post M1 (North)', x: 82, y: 22 },
  { id: 'G12', name: 'Gate 12 — South East', stand: 'South', occupancy: 71, capacity: 2100, accessibility: ['Ramp', 'Family Restroom'], medicalNearby: 'Post M3 (South)', x: 82, y: 78 },
];

interface InteractiveConcourseMapProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectGate?: (gate: GateInfo) => void;
  mode?: 'fan' | 'ops';
}

export function InteractiveConcourseMap({
  isOpen,
  onClose,
  onSelectGate,
  mode = 'fan',
}: InteractiveConcourseMapProps) {
  const [selectedGate, setSelectedGate] = useState<GateInfo>(DEFAULT_GATES[0]);
  const [filterStand, setFilterStand] = useState<string>('all');

  if (!isOpen) return null;

  const getStatusColor = (occ: number) => {
    if (occ >= 90) return '#C23B3B'; // away-red
    if (occ >= 70) return '#E8A33D'; // signal-amber
    return '#10b981'; // pitch emerald
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="glass-card w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden border border-white/20 shadow-2xl relative"
      >
        {/* Top Header */}
        <div className="h-1.5 w-full bg-gradient-to-r from-pitch via-signal-amber to-assist-blue" />
        
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-pitch/20 border border-pitch/40 flex items-center justify-center text-pitch-light">
              <Navigation size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-pitch-light">
                  MetLife Stadium · Level 0 & Concourse
                </span>
                <span className="text-[9px] px-2 py-0.5 rounded-full font-mono font-bold bg-white/10 text-white/70">
                  {mode === 'ops' ? 'Command Grid' : 'Live Wayfinding'}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-white">
                Interactive Stadium <span className="stadium-title">Concourse Map</span>
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all"
            aria-label="Close interactive map"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Layout: 2 Columns (Map visual + Inspector) */}
        <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row">
          {/* Map Canvas Visual */}
          <div className="flex-1 p-4 sm:p-6 flex flex-col items-center justify-center bg-black/40 border-b lg:border-b-0 lg:border-r border-white/10 relative min-h-[380px] sm:min-h-[460px]">
            {/* Stand navigation chips */}
            <div className="absolute top-4 left-4 z-20 flex gap-1.5 bg-black/60 backdrop-blur-md p-1 rounded-xl border border-white/10">
              {['all', 'North', 'East', 'South', 'West'].map((stand) => (
                <button
                  key={stand}
                  onClick={() => setFilterStand(stand)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-all ${filterStand === stand ? 'bg-pitch text-white' : 'text-white/50 hover:bg-white/10'}`}
                >
                  {stand}
                </button>
              ))}
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 z-20 hidden sm:flex items-center gap-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[10px] font-mono">
              <span className="flex items-center gap-1.5 text-pitch-light font-bold">
                <span className="w-2 h-2 rounded-full bg-pitch" /> Calm (&lt;70%)
              </span>
              <span className="flex items-center gap-1.5 text-signal-amber font-bold">
                <span className="w-2 h-2 rounded-full bg-signal-amber" /> Busy (70-89%)
              </span>
              <span className="flex items-center gap-1.5 text-away-red font-bold">
                <span className="w-2 h-2 rounded-full bg-away-red" /> Alert (&ge;90%)
              </span>
            </div>

            {/* Stadium Visual Oval Container */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border-2 border-white/10 flex items-center justify-center bg-concourse/50 shadow-[inset_0_0_60px_rgba(0,0,0,0.8)]">
              {/* Outer Seating Ring */}
              <div className="absolute inset-4 rounded-full border border-pitch/20 bg-pitch/5 flex items-center justify-center pointer-events-none">
                {/* Mid Tier Ring */}
                <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
                  {/* Central Football Pitch */}
                  <div className="w-28 h-40 sm:w-36 sm:h-48 rounded-xl border-2 border-pitch/40 bg-pitch/15 relative overflow-hidden flex flex-col items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                    {/* Pitch markings */}
                    <div className="w-full h-px bg-pitch/30 absolute top-1/2 -translate-y-1/2" />
                    <div className="w-12 h-12 rounded-full border border-pitch/30 absolute" />
                    <span className="text-[9px] font-mono font-bold tracking-widest text-pitch-light uppercase relative z-10 text-center">
                      MAIN PITCH
                    </span>
                  </div>
                </div>
              </div>

              {/* Stand Labels */}
              <span className="absolute top-2 font-mono text-[9px] font-bold uppercase text-white/40 tracking-widest">NORTH STAND</span>
              <span className="absolute bottom-2 font-mono text-[9px] font-bold uppercase text-white/40 tracking-widest">SOUTH STAND</span>
              <span className="absolute right-2 font-mono text-[9px] font-bold uppercase text-white/40 tracking-widest rotate-90">EAST STAND</span>
              <span className="absolute left-2 font-mono text-[9px] font-bold uppercase text-white/40 tracking-widest -rotate-90">WEST STAND</span>

              {/* Interactive Gate Markers */}
              {DEFAULT_GATES.map((gate) => {
                const color = getStatusColor(gate.occupancy);
                const isSelected = selectedGate.id === gate.id;
                const isFilteredOut = filterStand !== 'all' && filterStand.toLowerCase() !== gate.stand.toLowerCase();

                return (
                  <button
                    key={gate.id}
                    onClick={() => {
                      setSelectedGate(gate);
                      onSelectGate?.(gate);
                    }}
                    style={{ left: `${gate.x}%`, top: `${gate.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-10 group focus:outline-none ${isFilteredOut ? 'opacity-20 scale-75' : 'opacity-100 hover:scale-125'}`}
                    aria-label={`Gate ${gate.id} (${gate.occupancy}%)`}
                  >
                    <div
                      className={`relative flex items-center justify-center rounded-xl p-1 transition-all ${isSelected ? 'ring-4 ring-pitch-light scale-125 shadow-xl' : ''}`}
                      style={{ background: 'rgba(10,10,12,0.9)', border: `2px solid ${color}` }}
                    >
                      <span className="font-mono font-extrabold text-[10px] px-1.5 py-0.5 rounded text-white" style={{ color }}>
                        {gate.id}
                      </span>
                      {gate.occupancy >= 90 && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-away-red animate-ping" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inspector Panel */}
          <div className="w-full lg:w-96 p-5 sm:p-6 bg-concourse-light flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-white/10 text-white">
                  {selectedGate.stand} Stand Sector
                </span>
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase"
                  style={{
                    backgroundColor: `${getStatusColor(selectedGate.occupancy)}20`,
                    color: getStatusColor(selectedGate.occupancy),
                    border: `1px solid ${getStatusColor(selectedGate.occupancy)}40`,
                  }}
                >
                  {selectedGate.occupancy}% Occupancy
                </span>
              </div>

              <h4 className="text-2xl font-black font-display uppercase tracking-wide text-white mb-1">
                {selectedGate.name}
              </h4>
              <p className="text-xs text-floodlight/60 font-medium mb-4">
                Designed capacity of {selectedGate.capacity.toLocaleString()} fans per hour.
              </p>

              {/* Progress bar */}
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden mb-6">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${selectedGate.occupancy}%`,
                    backgroundColor: getStatusColor(selectedGate.occupancy),
                  }}
                />
              </div>

              {/* Facility Highlights */}
              <div className="space-y-3 mb-6">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
                  <Accessibility size={16} className="text-signal-amber flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-white/50 font-bold">
                      Accessibility Access
                    </span>
                    <span className="text-xs font-semibold text-white">
                      {selectedGate.accessibility.join(' · ')}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
                  <HeartPulse size={16} className="text-away-red flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-white/50 font-bold">
                      Nearest Medical Station
                    </span>
                    <span className="text-xs font-semibold text-white">
                      {selectedGate.medicalNearby}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
                  <ShieldAlert size={16} className="text-pitch-light flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-white/50 font-bold">
                      Security & Wayfinding
                    </span>
                    <span className="text-xs font-semibold text-white">
                      Active AI flow control · Turnstile monitoring online
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  onSelectGate?.(selectedGate);
                  onClose();
                }}
                className="btn-pulse w-full text-center py-2.5 text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <CheckCircle size={14} />
                {mode === 'ops' ? `Focus Gate ${selectedGate.id}` : `Navigate to ${selectedGate.id}`}
              </button>

              <button
                onClick={onClose}
                className="btn-ghost btn-sm w-full text-center text-xs"
              >
                Close Concourse View
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
