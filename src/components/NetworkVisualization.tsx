import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Lock, Network, ShieldAlert, ShieldCheck } from 'lucide-react';

const WAVE_PATHS = [
  { d: 'M -20 210 C 90 90, 180 310, 300 185 C 410 70, 500 265, 620 140', color: '#168BFF', opacity: 0.55, delay: 0 },
  { d: 'M -20 230 C 100 120, 195 335, 315 200 C 425 85, 515 280, 620 165', color: '#37C5E8', opacity: 0.75, delay: 0.2 },
  { d: 'M -20 250 C 110 145, 210 355, 330 215 C 440 105, 530 295, 620 185', color: '#168BFF', opacity: 0.45, delay: 0.4 },
  { d: 'M -20 190 C 80 65, 165 280, 285 168 C 395 55, 485 245, 620 120', color: '#37C5E8', opacity: 0.35, delay: 0.6 },
  { d: 'M -20 270 C 125 170, 225 370, 345 232 C 455 125, 545 310, 620 210', color: '#60A5FA', opacity: 0.28, delay: 0.8 },
  { d: 'M -20 170 C 75 260, 195 75, 315 215 C 425 340, 515 110, 620 245', color: '#37C5E8', opacity: 0.32, delay: 0.3 },
  { d: 'M -20 150 C 85 240, 205 55, 325 195 C 435 315, 525 90, 620 225', color: '#168BFF', opacity: 0.48, delay: 0.5 },
];

/**
 * Hero right-side animated cybersecurity visualization inspired by flowing multi-strand
 * telemetry waves, connected firewall/network nodes, and floating inspection badges.
 */
export const NetworkVisualization: React.FC = () => {
  return (
    <div className="relative h-[410px] sm:h-[460px] w-full select-none overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-nsa-dark/70 via-nsa-navy/90 to-[#050F20] p-4 shadow-card-dark">
      {/* Subtle inner grid and atmospheric radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full blur-3xl opacity-35"
        style={{ background: 'radial-gradient(circle, #168BFF 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 left-8 h-64 w-64 rounded-full blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle, #37C5E8 0%, transparent 70%)' }}
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-nsa-cyan animate-ping" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
            NSA Topology &amp; Audit Mesh
          </span>
        </div>
        <span className="rounded-full border border-nsa-cyan/30 bg-nsa-cyan/10 px-2.5 py-0.5 font-mono text-[10px] text-nsa-cyan">
          Prototype Telemetry
        </span>
      </div>

      {/* Sweeping Multi-Strand Animated Wave SVG */}
      <svg
        viewBox="0 0 600 380"
        className="absolute inset-0 h-full w-full pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <filter id="waveGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {WAVE_PATHS.map((wave, idx) => (
          <g key={idx}>
            <motion.path
              d={wave.d}
              fill="none"
              stroke={wave.color}
              strokeOpacity={wave.opacity}
              strokeWidth={idx % 2 === 0 ? 1.6 : 1.1}
              initial={{ pathLength: 0.2, opacity: 0.2 }}
              animate={{
                pathLength: [0.6, 1, 0.85, 1],
                opacity: [wave.opacity * 0.65, wave.opacity, wave.opacity * 0.75, wave.opacity],
              }}
              transition={{
                duration: 6 + idx * 0.7,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
                delay: wave.delay,
              }}
            />
            {/* Flowing light pulse along key strands */}
            {idx < 4 && (
              <path
                d={wave.d}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity={0.65}
                strokeWidth={1.6}
                strokeLinecap="round"
                filter="url(#waveGlow)"
                className="animate-pulse-flow"
                style={{ animationDuration: `${6 + idx * 1.4}s` }}
              />
            )}
          </g>
        ))}

        {/* Infrastructure interconnecting geometry lines */}
        <line
          x1="125"
          y1="145"
          x2="300"
          y2="195"
          stroke="#37C5E8"
          strokeOpacity="0.4"
          strokeDasharray="4 4"
        />
        <line
          x1="300"
          y1="195"
          x2="475"
          y2="130"
          stroke="#168BFF"
          strokeOpacity="0.45"
          strokeDasharray="4 4"
        />
        <line
          x1="300"
          y1="195"
          x2="445"
          y2="290"
          stroke="#37C5E8"
          strokeOpacity="0.4"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Center Core Intelligence Node */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-[49%] z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-nsa-cyan/50 bg-nsa-navy/95 shadow-[0_0_40px_rgba(55,197,232,0.45)] backdrop-blur-md">
          <div className="absolute -inset-2 rounded-3xl border border-nsa-blue/30 animate-pulse" />
          <div className="text-center">
            <Cpu className="mx-auto h-6 w-6 text-nsa-cyan" />
            <span className="mt-1 block font-mono text-[10px] font-bold tracking-wider text-white">
              NSA CORE
            </span>
          </div>
        </div>
      </motion.div>

      {/* Floating Telemetry Badge 1: Firewall Inspection */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        className="absolute left-4 top-16 z-10 max-w-[205px] rounded-xl border border-white/15 bg-nsa-dark/90 p-3 shadow-xl backdrop-blur-md"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-nsa-blue/20 text-nsa-cyan border border-nsa-blue/30">
            <Lock className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-white">Firewall Perimeter</div>
            <div className="font-mono text-[10px] text-nsa-cyan">Read-Only Config Poll</div>
          </div>
        </div>
      </motion.div>

      {/* Floating Telemetry Badge 2: Configuration & Vulnerability Check */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute right-4 top-20 z-10 max-w-[215px] rounded-xl border border-white/15 bg-white/95 p-3 text-nsa-navy shadow-2xl"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600">
            <ShieldAlert className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-nsa-navy">Config Analysis</div>
            <div className="text-[10px] font-medium text-slate-600">
              Permissive Rule Indicator
            </div>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="h-1.5 w-8 rounded-full bg-rose-500" />
          <span className="h-1.5 w-6 rounded-full bg-amber-400" />
          <span className="h-1.5 w-12 rounded-full bg-emerald-500" />
          <span className="ml-auto font-mono text-[9px] text-slate-500">ACL AUDIT</span>
        </div>
      </motion.div>

      {/* Floating Telemetry Badge 3: Multi-Vendor Connector */}
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-14 left-4 z-10 max-w-[210px] rounded-xl border border-nsa-cyan/30 bg-nsa-navy/90 p-3 shadow-xl backdrop-blur-md"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-nsa-cyan/15 text-nsa-cyan">
            <Network className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-white">Target Environments</div>
            <div className="text-[10px] text-slate-300">Cisco · Fortinet Roadmap</div>
          </div>
        </div>
      </motion.div>

      {/* Floating Telemetry Badge 4: Compliance & Monitoring */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="absolute bottom-8 right-4 z-10 max-w-[215px] rounded-xl border border-white/15 bg-nsa-dark/90 p-3 shadow-xl backdrop-blur-md"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-semibold text-white">Compliance Check</span>
          </div>
          <Activity className="h-3.5 w-3.5 text-nsa-cyan" />
        </div>
        <div className="mt-1.5 font-mono text-[10px] text-slate-300">
          Structured Findings · Prototype
        </div>
      </motion.div>
    </div>
  );
};
