import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Layers } from 'lucide-react';
import { ServiceItem } from '../data/siteContent';

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  return (
    <motion.article
      id={service.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className="group scroll-mt-28 flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-card-light transition-all duration-300 hover:-translate-y-1 hover:border-nsa-blue/40 hover:shadow-[0_22px_45px_-16px_rgba(22,139,255,0.2)]"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold tracking-wider text-nsa-blue">
            {service.number}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-nsa-blue/20 bg-nsa-light px-3 py-1 text-[11px] font-semibold text-nsa-dark">
            <Layers className="h-3 w-3 text-nsa-blue" />
            {service.stageTag}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-bold text-nsa-navy group-hover:text-nsa-blue transition-colors">
          {service.title}
        </h3>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
          {service.description}
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
          {service.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nsa-cyan" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-xl bg-nsa-light px-4 py-3 text-xs text-slate-600 border border-slate-200/70">
        <span className="font-semibold text-nsa-navy">Architectural Focus: </span>
        {service.architectureNote}
      </div>
    </motion.article>
  );
};
