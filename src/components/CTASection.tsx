import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  heading: string;
  description: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel?: string;
  onSecondaryClick?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({
  heading,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  onSecondaryClick,
}) => {
  return (
    <section className="relative overflow-hidden bg-nsa-navy py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(22,139,255,0.45) 0%, rgba(55,197,232,0.18) 45%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="linear-glass rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-nsa-cyan/30 bg-nsa-cyan/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-cyan">
            Start a Conversation
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={primaryTo}
              className="inline-flex items-center gap-2 rounded-xl bg-nsa-blue px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all duration-200 hover:bg-nsa-cyan hover:text-nsa-navy"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            {secondaryLabel && onSecondaryClick && (
              <button
                type="button"
                onClick={onSecondaryClick}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-nsa-cyan/60 hover:bg-white/10"
              >
                <span>{secondaryLabel}</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
