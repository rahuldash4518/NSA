import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, X } from 'lucide-react';
import { CapabilityItem } from '../data/siteContent';

interface CapabilityDetailModalProps {
  capability: CapabilityItem | null;
  onClose: () => void;
  onRequestDemo: () => void;
}

export const CapabilityDetailModal: React.FC<CapabilityDetailModalProps> = ({
  capability,
  onClose,
  onRequestDemo,
}) => {
  return (
    <AnimatePresence>
      {capability && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="capability-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-nsa-navy/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-nsa-dark p-6 sm:p-8 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center rounded-full border border-nsa-cyan/30 bg-nsa-cyan/10 px-3 py-0.5 font-mono text-[11px] text-nsa-cyan">
                  {capability.shortLabel} · Prototype Capability
                </span>
                <h3
                  id="capability-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-white"
                >
                  {capability.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close capability details"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              {capability.description}
            </p>

            <div className="mt-5 rounded-2xl border border-white/10 bg-nsa-navy/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-nsa-cyan">
                Intended Architectural Scope
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {capability.previewSummary}
              </p>
              <ul className="mt-4 space-y-2.5">
                {capability.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nsa-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestDemo();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-nsa-blue px-5 py-2.5 text-xs font-semibold text-white shadow-glow-blue hover:bg-nsa-cyan hover:text-nsa-navy transition-colors"
              >
                <span>Request a Walkthrough</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
