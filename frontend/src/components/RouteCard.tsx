/**
 * @fileoverview RouteCard — displays steps, mini-map mockup, and alternate route warnings.
 * Designed for light theme (Fan Companion).
 */

import { Navigation2, LocateFixed, AlertTriangle } from 'lucide-react';
import type { NavigationStep } from '../types';

interface RouteCardProps {
  navigation: {
    alternateRecommended: boolean;
    primaryCongestionLevel: number;
    totalEstimatedMinutes: number;
    primaryRoute: NavigationStep[];
    alternateRoute?: NavigationStep[];
  };
  from: string;
  to: string;
}

export function RouteCard({ navigation, from, to }: RouteCardProps) {
  const steps = navigation.alternateRecommended
    ? navigation.alternateRoute || []
    : navigation.primaryRoute;

  return (
    <div className="glass-card p-5 border-l-4 border-pitch shadow-2xl">
      {/* Alternate Route Alert Banner */}
      {navigation.alternateRecommended && (
        <div
          className="mb-4 p-3.5 rounded-xl text-xs flex items-start gap-2.5 bg-signal-amber/10 border border-signal-amber/30 text-white"
          role="alert"
        >
          <AlertTriangle size={16} className="text-signal-amber flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-bold text-signal-amber">
              Primary Route Congested ({navigation.primaryCongestionLevel}% occupancy)
            </p>
            <p className="text-floodlight/70 mt-0.5 text-xs">
              Alternate route automatically selected by AI to bypass heavy foot traffic.
            </p>
          </div>
        </div>
      )}

      {/* Origin/Destination Header */}
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <span className="text-[9px] uppercase tracking-widest text-signal-amber font-mono font-bold block">
            Navigation Route
          </span>
          <span className="text-sm font-black text-white flex items-center gap-2 mt-0.5 font-display uppercase tracking-wide">
            {from} <Navigation2 size={12} className="rotate-90 text-pitch" /> {to}
          </span>
        </div>
        <div className="text-right">
          <span className="text-2xl font-black font-display text-pitch-light block">
            ~{navigation.totalEstimatedMinutes}
          </span>
          <span className="text-[9px] uppercase tracking-wider text-floodlight/50 font-bold font-mono">
            minutes
          </span>
        </div>
      </div>

      {/* Mockup Mini-map */}
      <div
        className="h-32 w-full rounded-xl mb-4 relative overflow-hidden flex items-center justify-center bg-black/60 border border-white/10"
        aria-hidden="true"
      >
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle, #10b981 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }} />

        {/* Decorative Stadium Pitch Outline */}
        <div className="absolute w-28 h-16 rounded-full border-2 border-pitch/30 flex items-center justify-center bg-pitch/5">
          <span className="text-[8px] font-bold font-mono text-pitch-light/70 uppercase tracking-wider">stadium pitch</span>
        </div>

        {/* Animated Wayfinding Route Line */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 128" fill="none">
          <path
            d="M 40,90 Q 120,40 180,70 T 260,25"
            stroke="#10b981"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="8 6"
            className="animate-route-flow"
          />
          {/* Start and End nodes */}
          <circle cx="40" cy="90" r="5.5" fill="#3B7EC2" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="260" cy="25" r="5.5" fill="#10b981" stroke="#FFFFFF" strokeWidth="2" />
        </svg>

        <span className="absolute bottom-2 right-2 text-[8px] font-mono font-bold bg-black/80 text-pitch-light border border-pitch/30 px-2 py-0.5 rounded-md">
          LIVE MAP PREVIEW
        </span>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes routeFlow {
            to {
              strokeDashoffset: -28;
            }
          }
          .animate-route-flow {
            animation: routeFlow 3s linear infinite;
          }
        `}} />
      </div>

      {/* Step Checklist */}
      <ol className="space-y-3" aria-label="Navigation steps">
        {steps.map((step) => (
          <li key={step.stepNumber} className="flex gap-3 p-2 rounded-lg bg-white/5 border border-white/5">
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 text-white bg-pitch"
              aria-hidden="true"
            >
              {step.stepNumber}
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-white leading-tight">
                {step.instruction}
              </p>
              {step.landmark && (
                <span className="text-[10px] text-floodlight/60 flex items-center gap-1 mt-1 font-medium">
                  <LocateFixed size={10} className="text-signal-amber" aria-hidden="true" />
                  Landmark: {step.landmark}
                </span>
              )}
              <span className="text-[9px] font-mono text-pitch-light/80 block mt-0.5">
                ~{Math.round(step.estimatedTimeSeconds / 60)} min walk
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
