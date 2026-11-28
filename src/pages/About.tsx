import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { ABOUT_CONTENT } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { CTASection } from '../components/CTASection';

interface AboutProps {
  onOpenDemo: () => void;
}

const VALUE_ICONS = [ShieldCheck, Sparkles, Eye, Cpu, Layers];

export const About: React.FC<AboutProps> = ({ onOpenDemo }) => {
  usePageMeta(ABOUT_CONTENT.seo.title, ABOUT_CONTENT.seo.description);

  return (
    <div className="overflow-hidden">
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden bg-nsa-navy pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-hero-radial" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-nsa-cyan/30 bg-nsa-dark/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-cyan">
                {ABOUT_CONTENT.hero.eyebrow}
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
                {ABOUT_CONTENT.hero.heading}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {ABOUT_CONTENT.hero.description}
              </p>
            </motion.div>

            {/* Professional Cybersecurity Background Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="linear-glass relative rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-xs text-nsa-cyan">NSA Initiative Profile</span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300">
                    Prototype Stage
                  </span>
                </div>
                <div className="mt-5 space-y-3">
                  <div className="rounded-2xl border border-white/10 bg-nsa-navy/70 p-4">
                    <div className="text-xs font-semibold text-slate-400">Primary Focus</div>
                    <div className="mt-1 text-sm font-bold text-white">
                      AI-Driven Multi-Vendor Security Compliance Auditing
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-nsa-navy/70 p-4">
                      <div className="text-xs font-semibold text-slate-400">Initial Targets</div>
                      <div className="mt-1 text-sm font-bold text-nsa-cyan">Cisco &amp; Fortinet</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-nsa-navy/70 p-4">
                      <div className="text-xs font-semibold text-slate-400">Audit Posture</div>
                      <div className="mt-1 text-sm font-bold text-emerald-300">Read-Only First</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2, 3, 4: WHO WE ARE + MISSION + VISION */}
      <section className="bg-white py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Who We Are */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-nsa-blue">
                Who We Are
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-nsa-navy sm:text-4xl">
                {ABOUT_CONTENT.whoWeAre.heading}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {ABOUT_CONTENT.whoWeAre.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </motion.div>

            {/* Mission & Vision Cards */}
            <div className="space-y-6 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-slate-200 bg-nsa-light p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nsa-blue text-white">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-nsa-navy">
                    {ABOUT_CONTENT.mission.heading}
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                  {ABOUT_CONTENT.mission.content}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="rounded-3xl border border-nsa-navy/15 bg-nsa-navy p-7 text-white shadow-card-dark"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nsa-cyan/20 text-nsa-cyan border border-nsa-cyan/30">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {ABOUT_CONTENT.vision.heading}
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  {ABOUT_CONTENT.vision.content}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR CORE VALUES */}
      <section className="bg-nsa-light py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-nsa-blue">
              Guiding Principles
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-nsa-navy sm:text-4xl">
              {ABOUT_CONTENT.values.heading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {ABOUT_CONTENT.values.items.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card-light transition-all hover:-translate-y-1 hover:border-nsa-blue/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nsa-blue/10 text-nsa-blue">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-nsa-navy">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR TECHNOLOGY APPROACH */}
      <section className="relative overflow-hidden bg-nsa-navy py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-nsa-cyan/30 bg-nsa-dark/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-cyan">
                {ABOUT_CONTENT.technologyApproach.eyebrow}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {ABOUT_CONTENT.technologyApproach.heading}
              </h2>

              {/* Technical Illustration Card */}
              <div className="linear-glass mt-8 rounded-3xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-nsa-cyan">
                  <Lock className="h-4 w-4" />
                  <span>Architectural Blueprint</span>
                </div>
                <div className="mt-5 space-y-3">
                  <div className="rounded-xl border border-white/10 bg-nsa-navy/80 p-3.5">
                    <div className="font-mono text-[11px] text-slate-400">Layer 01 · Customer Edge</div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      Read-Only Connector (Authorized Collection)
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="h-5 w-0.5 bg-gradient-to-b from-nsa-cyan to-nsa-blue" />
                  </div>
                  <div className="rounded-xl border border-nsa-blue/35 bg-nsa-dark/90 p-3.5">
                    <div className="font-mono text-[11px] text-nsa-cyan">Layer 02 · Cloud Platform</div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      Normalized Multi-Vendor Analysis &amp; Compliance Checks
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="h-5 w-0.5 bg-gradient-to-b from-nsa-blue to-nsa-cyan" />
                  </div>
                  <div className="rounded-xl border border-white/10 bg-nsa-navy/80 p-3.5">
                    <div className="font-mono text-[11px] text-slate-400">Layer 03 · Output</div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      Structured Security Reporting &amp; Extensible APIs
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_CONTENT.technologyApproach.principles.map((principle, idx) => (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="linear-card rounded-2xl p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nsa-cyan" />
                    <div>
                      <h3 className="font-display text-sm sm:text-base font-bold capitalize text-white">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                        {principle.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: DEVELOPMENT JOURNEY */}
      <section className="bg-white py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-nsa-blue/25 bg-nsa-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-blue">
              {ABOUT_CONTENT.developmentJourney.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-nsa-navy sm:text-4xl">
              {ABOUT_CONTENT.developmentJourney.heading}
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              {ABOUT_CONTENT.developmentJourney.content}
            </p>
            <p className="mt-3 text-xs font-medium text-slate-500">
              {ABOUT_CONTENT.developmentJourney.note}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.developmentJourney.stages.map((item, idx) => {
              const isCurrent = item.status === 'Current Active Phase';
              return (
                <motion.div
                  key={item.stage}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`rounded-3xl border p-6 transition-all ${
                    isCurrent
                      ? 'border-nsa-blue bg-nsa-navy text-white shadow-glow-blue'
                      : 'border-slate-200 bg-nsa-light text-nsa-navy'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isCurrent ? 'text-nsa-cyan' : 'text-nsa-blue'
                      }`}
                    >
                      {item.stage}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        isCurrent
                          ? 'bg-nsa-cyan/20 text-nsa-cyan border border-nsa-cyan/40'
                          : 'bg-white text-slate-600 border border-slate-200'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isCurrent ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        heading="Explore Our Network Security Capabilities"
        description="Learn more about the auditing, configuration assessment, and compliance services NSA is building."
        primaryLabel="View Our Services"
        primaryTo="/services"
        secondaryLabel="Request a Demo"
        onSecondaryClick={onOpenDemo}
      />
    </div>
  );
};
