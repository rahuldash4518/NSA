import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BrainCircuit,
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

interface FeatureCardProps {
  capability: CapabilityItem;
  index: number;
  isSelected?: boolean;
  onLearnMore: (capability: CapabilityItem) => void;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  capability,
  index,
  isSelected = false,
  onLearnMore,
}) => {
  const Icon = ICON_MAP[capability.iconName];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 ${
        isSelected
          ? 'bg-nsa-dark border border-nsa-cyan/60 shadow-glow-cyan'
          : 'linear-card linear-card-hover'
      }`}
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-nsa-cyan/25 bg-nsa-blue/15 text-nsa-cyan transition-colors group-hover:bg-nsa-blue/25 group-hover:text-white">
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            0{index + 1}
          </span>
        </div>

        <h3 className="mt-5 font-display text-lg font-bold text-white group-hover:text-nsa-cyan transition-colors">
          {capability.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          {capability.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onLearnMore(capability)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-nsa-cyan hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-nsa-cyan rounded"
        >
          <span>Learn More</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <span className="text-[11px] font-mono text-slate-500">{capability.shortLabel}</span>
      </div>
    </motion.article>
  );
};
