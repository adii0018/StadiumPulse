
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CITIES = [
  {
    name: 'New York / New Jersey',
    stadium: 'MetLife Stadium',
    country: 'USA 🇺🇸',
    capacity: '82,500',
    role: 'FIFA World Cup 2026™ Final',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop',
    description: 'Hosting the World Cup 2026 Final. World-class transit, dual megascreens, and complete accessibility.',
  },
  {
    name: 'Mexico City',
    stadium: 'Estadio Azteca',
    country: 'Mexico 🇲🇽',
    capacity: '87,523',
    role: 'Official Opening Match',
    image: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=800&auto=format&fit=crop',
    description: 'The historic cathedral of football. First stadium to host three FIFA World Cup opening tournaments.',
  },
  {
    name: 'Toronto',
    stadium: 'BMO Field',
    country: 'Canada 🇨🇦',
    capacity: '45,736',
    role: 'Canada Group Matches',
    image: 'https://images.unsplash.com/photo-1507992781348-310259076fe0?q=80&w=800&auto=format&fit=crop',
    description: 'Expanded lakefront stadium in downtown Toronto with direct GO Transit rail links.',
  },
  {
    name: 'Los Angeles',
    stadium: 'SoFi Stadium',
    country: 'USA 🇺🇸',
    capacity: '70,240',
    role: 'USA Men’s National Team Opener',
    image: 'https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=800&auto=format&fit=crop',
    description: 'State-of-the-art dual-sided Infinity Screen by Samsung and cutting-edge crowd flow management.',
  },
];

export function HostCitiesSection() {
  const [selectedCity, setSelectedCity] = useState<(typeof CITIES)[0] | null>(null);

  return (
    <section className="py-24 bg-concourse-light relative overflow-hidden">
      <div className="absolute inset-0 bg-fifa-gradient opacity-5" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <div className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-signal-amber mb-2">
              Three Host Nations
            </div>
            <h2 className="text-4xl md:text-5xl font-black font-display uppercase tracking-wider mb-2">
              Host <span className="stadium-title">Cities</span> & Stadiums
            </h2>
            <p className="text-floodlight/60 text-sm max-w-xl">
              16 premier venues across the United States, Mexico, and Canada equipped with StadiumPulse agentic intelligence.
            </p>
          </div>
          <div>
            <button
              onClick={() => setSelectedCity(CITIES[0])}
              className="btn-ghost btn-sm text-xs font-bold uppercase tracking-widest text-signal-amber hover:text-white transition-colors"
            >
              Explore Venues &rarr;
            </button>
          </div>
        </motion.div>

        {/* Responsive grid with no overlapping */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CITIES.map((city, idx) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedCity(city)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer h-80 sm:h-88 lg:h-96 border border-white/10 hover:border-pitch/40 shadow-xl transition-all duration-300"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${city.image})` }}
              />
              
              {/* Overlays */}
              <div className="absolute inset-0 bg-concourse/65 group-hover:bg-concourse/35 transition-colors duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-concourse via-concourse/40 to-transparent opacity-95" />

              {/* Top country chip */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-black/60 backdrop-blur-md border border-white/10 text-white">
                  {city.country}
                </span>
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-5 flex flex-col justify-end z-10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-signal-amber font-mono mb-1">
                  {city.role}
                </span>
                <h3 className="text-xl font-black font-display uppercase tracking-wider text-white mb-0.5">
                  {city.name}
                </h3>
                <p className="text-xs text-floodlight/70 font-semibold mb-3">
                  {city.stadium}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                  <span className="flex items-center gap-1 text-[11px] font-mono text-floodlight/60">
                    <Users size={12} className="text-pitch" /> {city.capacity}
                  </span>
                  <span className="text-xs font-bold text-pitch group-hover:text-pitch-light flex items-center gap-1 transition-colors">
                    Details <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for Venue Details */}
      <AnimatePresence>
        {selectedCity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-card w-full max-w-lg p-6 relative border border-white/20 shadow-2xl overflow-hidden"
            >
              {/* Top Accent Strip */}
              <div className="h-1.5 w-full absolute top-0 left-0 bg-gradient-to-r from-pitch via-signal-amber to-assist-blue" />
              
              <button
                onClick={() => setSelectedCity(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-pitch/20 text-pitch-light border border-pitch/30">
                  {selectedCity.country}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-signal-amber font-bold">
                  {selectedCity.role}
                </span>
              </div>

              <h3 className="text-2xl font-black font-display uppercase tracking-wider text-white">
                {selectedCity.name}
              </h3>
              <p className="text-sm text-pitch-light font-bold mb-4 flex items-center gap-1.5">
                <MapPin size={14} /> {selectedCity.stadium}
              </p>

              <p className="text-xs text-floodlight/80 leading-relaxed mb-6 font-medium">
                {selectedCity.description}
              </p>

              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-white/5 border border-white/10 mb-6 font-mono text-xs">
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-white/40">Total Capacity</span>
                  <span className="font-bold text-white text-sm">{selectedCity.capacity} seats</span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-white/40">AI Monitoring</span>
                  <span className="font-bold text-pitch text-sm">Active (12 Gates)</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/fan"
                  onClick={() => setSelectedCity(null)}
                  className="btn-pulse btn-sm flex-1 text-center"
                >
                  Open in Fan Companion
                </Link>
                <button
                  onClick={() => setSelectedCity(null)}
                  className="btn-ghost btn-sm"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
