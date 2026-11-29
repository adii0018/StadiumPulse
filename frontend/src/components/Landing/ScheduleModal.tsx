import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar, MapPin, Search, Filter, ShieldCheck } from 'lucide-react';

export interface MatchFixture {
  id: number;
  matchNumber: number;
  date: string;
  time: string;
  stadium: string;
  city: string;
  team1: string;
  flag1: string;
  team2: string;
  flag2: string;
  group: string;
  stage: string;
  hot?: boolean;
}

const ALL_MATCHES: MatchFixture[] = [
  {
    id: 1,
    matchNumber: 1,
    date: 'Jun 11, 2026',
    time: '12:00 PM EST',
    stadium: 'Estadio Azteca',
    city: 'Mexico City, Mexico',
    team1: 'MEX',
    flag1: '🇲🇽',
    team2: 'RSA',
    flag2: '🇿🇦',
    group: 'Group A',
    stage: 'Opening Match',
    hot: true,
  },
  {
    id: 2,
    matchNumber: 2,
    date: 'Jun 12, 2026',
    time: '3:00 PM EST',
    stadium: 'SoFi Stadium',
    city: 'Los Angeles, USA',
    team1: 'USA',
    flag1: '🇺🇸',
    team2: 'WAL',
    flag2: '🏴󠁧󠁢󠁷󠁬󠁳󠁿',
    group: 'Group B',
    stage: 'Group Stage',
    hot: true,
  },
  {
    id: 3,
    matchNumber: 3,
    date: 'Jun 12, 2026',
    time: '6:00 PM EST',
    stadium: 'BMO Field',
    city: 'Toronto, Canada',
    team1: 'CAN',
    flag1: '🇨🇦',
    team2: 'NGA',
    flag2: '🇳🇬',
    group: 'Group C',
    stage: 'Group Stage',
  },
  {
    id: 4,
    matchNumber: 4,
    date: 'Jun 13, 2026',
    time: '1:00 PM EST',
    stadium: 'MetLife Stadium',
    city: 'New York/NJ, USA',
    team1: 'ARG',
    flag1: '🇦🇷',
    team2: 'KOR',
    flag2: '🇰🇷',
    group: 'Group D',
    stage: 'Group Stage',
    hot: true,
  },
  {
    id: 5,
    matchNumber: 5,
    date: 'Jun 13, 2026',
    time: '4:00 PM EST',
    stadium: 'Estadio BBVA',
    city: 'Monterrey, Mexico',
    team1: 'BRA',
    flag1: '🇧🇷',
    team2: 'JPN',
    flag2: '🇯🇵',
    group: 'Group E',
    stage: 'Group Stage',
    hot: true,
  },
  {
    id: 6,
    matchNumber: 6,
    date: 'Jun 14, 2026',
    time: '2:00 PM EST',
    stadium: 'Mercedes-Benz Stadium',
    city: 'Atlanta, USA',
    team1: 'FRA',
    flag1: '🇫🇷',
    team2: 'AUS',
    flag2: '🇦🇺',
    group: 'Group F',
    stage: 'Group Stage',
  },
  {
    id: 7,
    matchNumber: 7,
    date: 'Jun 14, 2026',
    time: '5:00 PM EST',
    stadium: 'BC Place',
    city: 'Vancouver, Canada',
    team1: 'GER',
    flag1: '🇩🇪',
    team2: 'COL',
    flag2: '🇨🇴',
    group: 'Group G',
    stage: 'Group Stage',
  },
  {
    id: 8,
    matchNumber: 104,
    date: 'Jul 19, 2026',
    time: '3:00 PM EST',
    stadium: 'MetLife Stadium',
    city: 'New York/NJ, USA',
    team1: 'FINALIST 1',
    flag1: '🏆',
    team2: 'FINALIST 2',
    flag2: '⚽',
    group: 'Grand Final',
    stage: 'World Cup Final',
    hot: true,
  },
];

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ScheduleModal({ isOpen, onClose }: ScheduleModalProps) {
  const [search, setSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  if (!isOpen) return null;

  const groups = ['all', 'Group A', 'Group B', 'Group C', 'Group D', 'Group E', 'Group F', 'Grand Final'];

  const filteredMatches = ALL_MATCHES.filter((m) => {
    const matchesSearch =
      m.team1.toLowerCase().includes(search.toLowerCase()) ||
      m.team2.toLowerCase().includes(search.toLowerCase()) ||
      m.stadium.toLowerCase().includes(search.toLowerCase()) ||
      m.city.toLowerCase().includes(search.toLowerCase());
    const matchesGroup = selectedGroup === 'all' || m.group === selectedGroup;
    return matchesSearch && matchesGroup;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="glass-card w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden border border-white/20 shadow-2xl relative"
      >
        {/* Top brand header */}
        <div className="h-1.5 w-full bg-gradient-to-r from-pitch via-signal-amber to-pitch" />

        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="fifa-badge">
                <ShieldCheck size={11} /> Official Tournament Schedule
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-white">
              FIFA World Cup 2026™ <span className="stadium-title">Fixtures</span>
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all flex-shrink-0"
            aria-label="Close schedule modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Filter bar */}
        <div className="p-4 sm:px-6 bg-white/5 border-b border-white/10 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by team, stadium, or host city..."
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-pitch"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 custom-scroll">
            <Filter size={13} className="text-signal-amber flex-shrink-0 mr-1" />
            {groups.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGroup(g)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-all whitespace-nowrap ${selectedGroup === g ? 'bg-pitch text-white' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Matches list */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 custom-scroll">
          {filteredMatches.length === 0 ? (
            <div className="text-center py-12 text-white/40 font-mono text-xs">
              No matches found matching your filters.
            </div>
          ) : (
            filteredMatches.map((m) => (
              <div
                key={m.id}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-pitch/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[10px] font-mono font-bold text-signal-amber border border-white/10 flex-shrink-0">
                    M{m.matchNumber}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono font-bold uppercase text-pitch">
                        {m.group}
                      </span>
                      <span className="text-[10px] text-white/40">·</span>
                      <span className="text-[10px] text-white/50">{m.stage}</span>
                      {m.hot && (
                        <span className="px-1.5 py-0.2 rounded text-[8px] font-mono uppercase font-bold bg-away-red/20 text-away-red border border-away-red/30">
                          High Demand
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-base sm:text-lg font-black font-display tracking-wide text-white">
                      <span>{m.flag1} {m.team1}</span>
                      <span className="text-xs font-mono font-normal text-white/30">VS</span>
                      <span>{m.team2} {m.flag2}</span>
                    </div>
                  </div>
                </div>

                <div className="sm:text-right flex sm:flex-col items-start sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 border-white/5 text-xs text-floodlight/60">
                  <div className="flex items-center gap-1.5 text-white/80 font-medium">
                    <Calendar size={12} className="text-pitch" />
                    <span>{m.date} · {m.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-floodlight/50 text-[11px] mt-0.5">
                    <MapPin size={11} className="text-signal-amber" />
                    <span>{m.stadium}, {m.city}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white/5 border-t border-white/10 flex items-center justify-between text-xs">
          <span className="text-[10px] font-mono text-white/50">
            Showing {filteredMatches.length} of {ALL_MATCHES.length} fixtures
          </span>
          <button onClick={onClose} className="btn-ghost btn-sm">
            Close Schedule
          </button>
        </div>
      </motion.div>
    </div>
  );
}
