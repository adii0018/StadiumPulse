import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TICKER_ITEMS = [
  {
    type: 'match',
    text: '⚽ LIVE · MEX 1 - 0 RSA · 68\' · Estadio Azteca · Match Day 1',
    badge: 'LIVE SCORE',
    badgeColor: '#C23B3B',
  },
  {
    type: 'transit',
    text: '🚇 Sounder Train & Metro Line A operating at peak 6-min frequency for Lumen Field gates',
    badge: 'TRANSIT UPDATE',
    badgeColor: '#10b981',
  },
  {
    type: 'weather',
    text: '🌤️ 22°C (72°F) · Clear Skies · Stadium Roof Open · Low Wind Conditions',
    badge: 'WEATHER',
    badgeColor: '#3B7EC2',
  },
  {
    type: 'concourse',
    text: '🛡️ Gates 1, 2, 4, 8 & 11 reporting calm entry queues (&lt;3 min wait)',
    badge: 'CONCOURSE',
    badgeColor: '#E8A33D',
  },
];

export function LiveMatchTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = TICKER_ITEMS[currentIndex];

  return (
    <div
      className="w-full bg-black/70 backdrop-blur-md border-b border-white/10 px-4 py-2 flex items-center justify-between text-xs font-mono overflow-hidden select-none z-30"
      role="region"
      aria-label="Tournament status ticker"
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-3">
        {/* Left Indicator */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pitch opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pitch" />
          </span>
          <span className="font-black text-white text-[10px] uppercase tracking-wider hidden sm:inline">
            FIFA 2026 PULSE
          </span>
        </div>

        {/* Dynamic Center Message */}
        <div className="flex-1 overflow-hidden h-5 flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2.5 truncate"
            >
              <span
                className="px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider flex-shrink-0"
                style={{
                  backgroundColor: `${current.badgeColor}25`,
                  color: current.badgeColor,
                  border: `1px solid ${current.badgeColor}40`,
                }}
              >
                {current.badge}
              </span>
              <span className="text-floodlight/90 text-[11px] font-medium truncate font-sans">
                {current.text}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right dots navigation */}
        <div className="hidden md:flex items-center gap-1.5 flex-shrink-0">
          {TICKER_ITEMS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all ${currentIndex === i ? 'w-4 bg-pitch' : 'w-1.5 bg-white/20 hover:bg-white/40'}`}
              aria-label={`Go to ticker item ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
