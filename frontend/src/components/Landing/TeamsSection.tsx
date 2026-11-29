
import { useState } from 'react';
import { motion } from 'framer-motion';

const TEAMS = [
  { id: 'ARG', name: 'Argentina', flag: '🇦🇷', group: 'Defending Champions', ranking: '#1 FIFA Rank' },
  { id: 'FRA', name: 'France', flag: '🇫🇷', group: '2022 Finalists', ranking: '#2 FIFA Rank' },
  { id: 'BRA', name: 'Brazil', flag: '🇧🇷', group: '5-Time Champions', ranking: '#3 FIFA Rank' },
  { id: 'ENG', name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'European Contenders', ranking: '#4 FIFA Rank' },
  { id: 'ESP', name: 'Spain', flag: '🇪🇸', group: 'European Champions', ranking: '#5 FIFA Rank' },
  { id: 'USA', name: 'USA', flag: '🇺🇸', group: 'Host Nation', ranking: 'Host Seed' },
  { id: 'MEX', name: 'Mexico', flag: '🇲🇽', group: 'Host Nation', ranking: 'Host Seed' },
  { id: 'CAN', name: 'Canada', flag: '🇨🇦', group: 'Host Nation', ranking: 'Host Seed' },
];

export function TeamsSection() {
  const [flippedId, setFlippedId] = useState<string | null>(null);

  const toggleFlip = (id: string) => {
    setFlippedId((current) => (current === id ? null : id));
  };

  return (
    <section className="py-24 bg-concourse relative perspective-1000">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-signal-amber mb-2">
            Tournament Roster
          </div>
          <h2 className="text-4xl md:text-5xl font-black font-display uppercase tracking-wider mb-4">
            The <span className="stadium-title">Contenders</span>
          </h2>
          <p className="text-floodlight/60 max-w-2xl mx-auto text-sm">
            48 nations. 104 matches. Hover or tap any team card to inspect tournament seed details.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
          {TEAMS.map((team, idx) => {
            const isFlipped = flippedId === team.id;
            return (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative h-52 rounded-2xl cursor-pointer select-none"
                style={{ perspective: '1000px' }}
                onClick={() => toggleFlip(team.id)}
              >
                {/* Flip Container */}
                <div
                  className={`w-full h-full relative transition-transform duration-500 preserve-3d group-hover-flip ${isFlipped ? 'flip-active' : ''}`}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden bg-concourse-light/80 border border-white/10 rounded-2xl flex flex-col items-center justify-center p-4 glass-card group-hover:border-pitch/40 transition-colors">
                    <span className="text-5xl mb-2 filter drop-shadow-md">{team.flag}</span>
                    <span className="font-display font-black text-2xl uppercase tracking-wider text-white">
                      {team.id}
                    </span>
                    <span className="text-xs font-semibold text-floodlight/60 mt-1">
                      {team.name}
                    </span>
                    <span className="mt-3 text-[9px] font-mono uppercase tracking-wider text-white/30 border border-white/10 px-2 py-0.5 rounded-full">
                      Flip details &rarr;
                    </span>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-pitch/20 via-concourse to-concourse border border-pitch/40 rounded-2xl flex flex-col items-center justify-center p-4 shadow-[0_0_24px_rgba(16,185,129,0.25)]">
                    <span className="text-[10px] font-mono font-bold text-signal-amber uppercase tracking-wider mb-1">
                      {team.ranking}
                    </span>
                    <span className="font-display font-black text-xl uppercase text-center text-white mb-1">
                      {team.name}
                    </span>
                    <span className="text-xs text-floodlight/70 text-center font-medium leading-tight mb-3">
                      {team.group}
                    </span>
                    <div className="text-[10px] uppercase font-bold text-pitch border border-pitch/30 bg-pitch/10 px-3 py-1 rounded-full">
                      Fan Base Active
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
