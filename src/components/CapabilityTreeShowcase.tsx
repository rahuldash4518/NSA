import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  FileBarChart2,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { CapabilityItem } from '../data/siteContent';

const ICON_MAP = {
  eye: Eye,
  shieldCheck: ShieldCheck,
  sliders: SlidersHorizontal,
  clipboardCheck: ClipboardCheck,
  brainCircuit: BrainCircuit,
  fileBarChart: FileBarChart2,
};

interface CapabilityTreeShowcaseProps {
  capabilities: CapabilityItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

/**
 * Interactive vertical connected node tree + stacked depth card deck inspired by
 * enterprise cybersecurity platform showcases (AlgoSec Horizon reference).
 */
export const CapabilityTreeShowcase: React.FC<CapabilityTreeShowcaseProps> = ({
  capabilities,
  activeId,
  onSelect,
}) => {
  const [paused, setPaused] = useState(false);

  const activeIndex = Math.max(
    0,
    capabilities.findIndex((c) => c.id === activeId)
  );
  const activeCapability = capabilities[activeIndex];
  const ActiveIcon = ICON_MAP[activeCapability.iconName];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % capabilities.length;
      onSelect(capabilities[nextIndex].id);
    }, 5500);
    return () => clearInterval(timer);
  }, [activeIndex, capabilities, onSelect, paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Left: Connected Node Tree */}
      <div className="relative lg:col-span-5">
        {/* Continuous vertical rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-7 left-[19px] top-7 w-[2px] bg-gradient-to-b from-nsa-cyan/50 via-nsa-blue/40 to-nsa-cyan/20"
        />

        <ul className="space-y-2.5" role="tablist" aria-label="NSA Platform Capabilities">
          {capabilities.map((cap, idx) => {
            const isActive = cap.id === activeCapability.id;
            return (
              <li key={cap.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelect(cap.id)}
                  className={`group relative flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left transition-all duration-200 ${
                    isActive
                      ? 'bg-nsa-dark/80 border border-nsa-cyan/35 shadow-[0_10px_28px_-12px_rgba(55,197,232,0.45)]'
                      : 'border border-transparent hover:bg-white/[0.04]'
                  }`}
                >
                  {/* Node Dot */}
                  <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center">
                    {isActive && (
                      <motion.span
                        layoutId="capabilityNodeHalo"
                        className="absolute h-7 w-7 rounded-full bg-nsa-cyan/25 blur-[2px]"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      />
                    )}
                    <span
                      className={`h-3 w-3 rounded-full border-2 transition-all duration-200 ${
                        isActive
                          ? 'scale-110 border-white bg-nsa-cyan shadow-[0_0_12px_#37C5E8]'
                          : 'border-slate-500 bg-nsa-navy group-hover:border-nsa-cyan'
                      }`}
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-sm sm:text-base font-semibold transition-colors ${
                          isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                        }`}
                      >
                        {cap.title}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">0{idx + 1}</span>
                    </div>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-1 text-xs text-slate-300 line-clamp-2"
                      >
                        {cap.previewSummary}
                      </motion.p>
                    )}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right: Stacked Depth Card Deck */}
      <div className="relative lg:col-span-7 pt-6 pb-4">
        {/* Stacked physical depth layers behind the active card */}
        <div
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-20 rounded-3xl border border-white/10 bg-nsa-dark/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-4 top-3 h-20 rounded-3xl border border-white/15 bg-nsa-dark/65"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCapability.id}
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 overflow-hidden rounded-3xl border border-white/15 bg-white text-nsa-navy shadow-[0_30px_70px_-20px_rgba(2,8,20,0.85)]"
          >
            {/* Dark navy vector-mesh header inside card (inspired by Image 2) */}
            <div className="relative h-48 sm:h-56 overflow-hidden bg-gradient-to-br from-[#07172E] via-[#0E284D] to-[#081A35] p-6">
              <svg
                viewBox="0 0 560 220"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <motion.path
                    key={i}
                    d={`M -20 ${190 - i * 16} Q ${190 + i * 25} ${20 + i * 12}, 580 ${150 - i * 18}`}
                    fill="none"
                    stroke={i % 2 === 0 ? '#37C5E8' : '#168BFF'}
                    strokeOpacity={0.22 + i * 0.08}
                    strokeWidth={i === 3 ? 2 : 1.2}
                    initial={{ pathLength: 0.3 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: i * 0.06 }}
                  />
                ))}
              </svg>

              <div className="relative z-10 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-nsa-cyan/40 bg-white/95 text-nsa-navy shadow-lg">
                  <ActiveIcon className="h-6 w-6 text-nsa-blue" />
                </div>
                <span className="rounded-full border border-nsa-cyan/35 bg-nsa-navy/80 px-3 py-1 font-mono text-[11px] font-medium text-nsa-cyan backdrop-blur">
                  {activeCapability.shortLabel}
                </span>
              </div>

              {/* Telemetry strip inside dark graphic */}
              <div className="relative z-10 mt-10 grid grid-cols-3 gap-2.5">
                {activeCapability.mockMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/15 bg-nsa-navy/75 px-3 py-2 backdrop-blur-md"
                  >
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-white truncate">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card Content Body */}
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-nsa-navy">
                  {activeCapability.title}
                </h3>
                <span className="font-mono text-xs font-semibold text-nsa-blue">
                  0{activeIndex + 1} / 0{capabilities.length}
                </span>
              </div>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                {activeCapability.description}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5">
                {activeCapability.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nsa-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
                <span>Prototype capability architecture preview</span>
                <span className="inline-flex items-center gap-1 font-semibold text-nsa-blue">
                  Click nodes to explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
