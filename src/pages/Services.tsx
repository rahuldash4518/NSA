import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Info, MinusCircle } from 'lucide-react';
import { SERVICES_CONTENT } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { ServiceCard } from '../components/ServiceCard';

export const Services: React.FC = () => {
  usePageMeta(SERVICES_CONTENT.seo.title, SERVICES_CONTENT.seo.description);

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden bg-nsa-navy pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-hero-radial" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-nsa-cyan/30 bg-nsa-dark/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-cyan">
              {SERVICES_CONTENT.hero.eyebrow}
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              {SERVICES_CONTENT.hero.heading}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              {SERVICES_CONTENT.hero.description}
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-nsa-cyan/25 bg-nsa-dark/80 px-4 py-3.5 text-xs sm:text-sm text-slate-200">
              <Info className="h-4 w-4 shrink-0 text-nsa-cyan mt-0.5" />
              <span>{SERVICES_CONTENT.hero.notice}</span>
            </div>
          </motion.div>

          {/* Quick Jump Pills */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {SERVICES_CONTENT.services.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.id}`}
                className="rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-nsa-cyan/50 hover:bg-white/10 hover:text-white"
              >
                <span className="font-mono text-nsa-cyan mr-1.5">{srv.number.replace('SERVICE ', '')}</span>
                {srv.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SIX DEDICATED SERVICE SECTIONS */}
      <section className="bg-nsa-light py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_CONTENT.services.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH: TRADITIONAL VS NSA'S PROPOSED APPROACH */}
      <section className="bg-white py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-nsa-blue/25 bg-nsa-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-blue">
              {SERVICES_CONTENT.comparison.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-nsa-navy sm:text-4xl">
              {SERVICES_CONTENT.comparison.heading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Traditional Approach */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border border-slate-200 bg-nsa-light p-8"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Current Industry Friction
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-nsa-navy">
                {SERVICES_CONTENT.comparison.traditional.title}
              </h3>
              <ul className="mt-6 space-y-4">
                {SERVICES_CONTENT.comparison.traditional.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-600">
                    <MinusCircle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* NSA's Proposed Approach */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden rounded-3xl border border-nsa-blue/40 bg-nsa-navy p-8 text-white shadow-card-dark"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-nsa-blue/25 blur-3xl"
              />
              <div className="relative z-10">
                <div className="text-xs font-bold uppercase tracking-wider text-nsa-cyan">
                  Target Platform Architecture
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {SERVICES_CONTENT.comparison.nsa.title}
                </h3>
                <ul className="mt-6 space-y-4">
                  {SERVICES_CONTENT.comparison.nsa.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-nsa-cyan" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-nsa-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {SERVICES_CONTENT.cta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            {SERVICES_CONTENT.cta.description}
          </p>
          <div className="mt-8">
            <Link
              to="/support#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-nsa-blue px-7 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all hover:bg-nsa-cyan hover:text-nsa-navy"
            >
              <span>{SERVICES_CONTENT.cta.buttonLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
