import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Radio, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

interface EmergencyBroadcastModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBroadcast?: (message: string, severity: 'info' | 'warning' | 'urgent') => void;
}

export function EmergencyBroadcastModal({
  isOpen,
  onClose,
  onBroadcast,
}: EmergencyBroadcastModalProps) {
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState<'info' | 'warning' | 'urgent'>('warning');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const presets = [
    { label: 'Gate Diversion', text: 'Gate 7 at peak capacity. Fans approaching South Stand please redirect to Gates 5 or 6.' },
    { label: 'Transit Protocol', text: 'Post-match express shuttles are now boarding at East & West transit plazas.' },
    { label: 'Weather Advisory', text: 'Brief summer rain expected. Covered concourses remain open at Level 1 & Level 2.' },
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onBroadcast?.(message, severity);
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="glass-card w-full max-w-lg p-6 relative border border-white/20 shadow-2xl"
      >
        {/* Top Strip */}
        <div className="h-1.5 w-full absolute top-0 left-0 bg-away-red" />

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-away-red/20 border border-away-red/40 flex items-center justify-center text-away-red">
              <Radio size={16} className="animate-pulse" />
            </div>
            <div>
              <h3 className="font-display font-black text-xl text-white uppercase tracking-wider">
                Staff Broadcast Center
              </h3>
              <p className="text-[10px] font-mono text-white/50 uppercase">
                Dispatch Live Push Notification to Fan Companion Apps
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 text-white/60 hover:text-white"
            aria-label="Close broadcast modal"
          >
            <X size={18} />
          </button>
        </div>

        {sent ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 size={44} className="mx-auto text-pitch animate-bounce" />
            <h4 className="font-bold text-white text-base">Broadcast Successfully Dispatched!</h4>
            <p className="text-xs text-white/60">
              Notification sent to all connected fan companion clients in the stadium sector.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSend} className="space-y-4">
            {/* Severity selection */}
            <div>
              <label className="block text-[10px] font-mono uppercase font-bold text-white/60 mb-1.5">
                Broadcast Priority Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['info', 'warning', 'urgent'] as const).map((sev) => (
                  <button
                    key={sev}
                    type="button"
                    onClick={() => setSeverity(sev)}
                    className={`py-2 px-3 rounded-xl text-xs font-mono font-bold uppercase transition-all border ${severity === sev ? (sev === 'urgent' ? 'bg-away-red text-white border-away-red' : sev === 'warning' ? 'bg-signal-amber text-black border-signal-amber' : 'bg-assist-blue text-white border-assist-blue') : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}
                  >
                    {sev}
                  </button>
                ))}
              </div>
            </div>

            {/* Presets */}
            <div>
              <label className="block text-[10px] font-mono uppercase font-bold text-white/60 mb-1.5">
                Quick Dispatch Presets
              </label>
              <div className="flex flex-wrap gap-1.5">
                {presets.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setMessage(p.text)}
                    className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 transition-colors"
                  >
                    + {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Message */}
            <div>
              <label htmlFor="broadcast-msg" className="block text-[10px] font-mono uppercase font-bold text-white/60 mb-1.5">
                Announcement Message (Multi-lingual AI Broadcast)
              </label>
              <textarea
                id="broadcast-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter alert text for fan screens..."
                required
                className="w-full p-3 rounded-xl text-xs bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-pitch resize-none"
              />
            </div>

            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[10px] text-white/60 flex items-center gap-2 font-mono">
              <ShieldAlert size={14} className="text-signal-amber flex-shrink-0" />
              <span>Automatically translated into English, Spanish, and Hindi on user devices.</span>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={!message.trim()}
                className="btn-pulse flex-1 py-2.5 text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send size={13} />
                Send Broadcast
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-ghost btn-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
