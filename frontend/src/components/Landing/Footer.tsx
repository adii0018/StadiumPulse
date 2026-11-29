
import { useState } from 'react';
import { Trophy, Twitter, Instagram, Facebook, Youtube, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-concourse pt-20 pb-12 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group mb-4 inline-flex">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105 bg-pitch/20 border border-pitch/40 shadow-[0_0_16px_rgba(16,185,129,0.25)]"
              >
                <Trophy size={20} className="text-pitch-light" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tight font-display text-white">
                  Stadium<span className="stadium-title">Pulse</span>
                </span>
                <span className="text-[9px] font-bold tracking-widest uppercase font-mono text-white/50">
                  FIFA World Cup 2026™ · Command Center
                </span>
              </div>
            </Link>
            <p className="text-floodlight/60 max-w-sm text-xs leading-relaxed mb-6 font-medium">
              The premier agentic AI command center and smart fan companion for the greatest sporting event on earth. Feel the real-time pulse of the tournament across all 16 stadiums.
            </p>

            {/* Newsletter */}
            <div className="max-w-md">
              <label htmlFor="newsletter-email" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-signal-amber mb-1.5">
                Get Live Gate & Match Alerts
              </label>
              {subscribed ? (
                <div className="p-2.5 rounded-xl bg-pitch/15 border border-pitch/30 text-pitch-light text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 size={16} /> Subscribed to StadiumPulse alerts!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    required
                    className="flex-1 px-3.5 py-2 rounded-xl text-xs bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-pitch"
                  />
                  <button type="submit" className="btn-pulse btn-sm flex items-center gap-1.5">
                    <span>Subscribe</span>
                    <Send size={12} />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4 text-xs font-mono">Platform Navigation</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/fan" className="text-floodlight/60 hover:text-pitch-light transition-colors text-xs flex items-center gap-1.5">
                  <span className="text-pitch text-[10px]">&bull;</span> Fan Companion Portal
                </Link>
              </li>
              <li>
                <Link to="/ops" className="text-floodlight/60 hover:text-pitch-light transition-colors text-xs flex items-center gap-1.5">
                  <span className="text-pitch text-[10px]">&bull;</span> Staff Command Center (Ops)
                </Link>
              </li>
              <li>
                <Link to="/fan" className="text-floodlight/60 hover:text-pitch-light transition-colors text-xs flex items-center gap-1.5">
                  <span className="text-pitch text-[10px]">&bull;</span> Wayfinding & Gate Routing
                </Link>
              </li>
              <li>
                <Link to="/fan" className="text-floodlight/60 hover:text-pitch-light transition-colors text-xs flex items-center gap-1.5">
                  <span className="text-pitch text-[10px]">&bull;</span> Accessibility Assistance (24/7)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4 text-xs font-mono">Tournament Network</h4>
            <div className="flex gap-2.5 mb-6">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-pitch hover:text-white hover:border-pitch transition-all"
                aria-label="Twitter"
              >
                <Twitter size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-pitch hover:text-white hover:border-pitch transition-all"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-pitch hover:text-white hover:border-pitch transition-all"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-pitch hover:text-white hover:border-pitch transition-all"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[11px] text-floodlight/60 flex items-start gap-2">
              <ShieldCheck size={16} className="text-pitch flex-shrink-0 mt-0.5" />
              <span>Verified multi-agent infrastructure compliant with FIFA Safety and Security Stadium Code.</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40 font-mono">
          <p>&copy; 2026 StadiumPulse. All rights reserved · FIFA World Cup 2026™.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Security Protocol</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
