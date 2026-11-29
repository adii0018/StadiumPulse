import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function CountUp({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      const easeOut = 1 - Math.pow(1 - percentage, 4);
      setCount(Math.floor(easeOut * end));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

const STATS = [
  { end: 48,  suffix: '',   label: 'Qualified Nations', sub: 'Across 6 Continents', color: '#10b981' },
  { end: 104, suffix: '',   label: 'Total Matches',     sub: '39-Day Tournament',   color: '#E8A33D' },
  { end: 16,  suffix: '',   label: 'Host Cities',       sub: 'USA · Mexico · Canada', color: '#3B7EC2' },
  { end: 6,   suffix: '.5M', label: 'Attending Fans',   sub: 'Live In Stadiums',    color: '#34d399' },
];

export function StatsSection() {
  return (
    <section className="py-28 relative overflow-hidden" style={{ background: '#09090b' }}>
      {/* Ambient accent layers */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 fifa-divider" />
        <div className="absolute bottom-0 left-0 right-0 fifa-divider" />
        {/* Radial glow behind numbers */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.09) 0%, rgba(232,163,61,0.06) 50%, transparent 80%)' }} />
        {/* Dot pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[10px] font-mono font-bold uppercase tracking-[0.35em] text-signal-amber mb-2">
            By The Numbers · FIFA World Cup 2026™
          </p>
          <h2 className="text-3xl md:text-5xl font-black font-display uppercase tracking-wider text-floodlight">
            The <span className="stadium-title">Greatest</span> Sporting Stage
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center text-center group glass-card p-6 border border-white/5 hover:border-pitch/30 transition-all duration-300"
            >
              {/* Number */}
              <div
                className="text-5xl sm:text-6xl md:text-7xl font-black font-display mb-2 tabular-nums transition-all duration-300 group-hover:scale-105"
                style={{
                  color: stat.color,
                  textShadow: `0 0 35px ${stat.color}40`,
                }}
              >
                <CountUp end={stat.end} />
                <span>{stat.suffix}</span>
              </div>

              {/* Divider line */}
              <div className="w-12 h-0.5 mb-3 rounded-full transition-all duration-300 group-hover:w-20"
                style={{ background: stat.color, opacity: 0.6 }} aria-hidden="true" />

              <span className="text-sm font-bold uppercase tracking-wider text-floodlight mb-0.5">
                {stat.label}
              </span>
              <span className="text-[10px] font-mono text-floodlight/50 uppercase">
                {stat.sub}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
