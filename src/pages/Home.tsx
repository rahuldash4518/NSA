import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu, Eye, Layers, Lock, Network, Radio, Shield, Sparkles, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CapabilityItem, HOME_CONTENT } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { NetworkVisualization } from '../components/NetworkVisualization';
import { PlatformPreviewFrame } from '../components/PlatformPreviewFrame';
import { CapabilityTreeShowcase } from '../components/CapabilityTreeShowcase';
import { FeatureCard } from '../components/FeatureCard';
import { CapabilityDetailModal } from '../components/CapabilityDetailModal';
import { CTASection } from '../components/CTASection';

interface HomeProps {
  onOpenDemo: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenDemo }) => {
  usePageMeta(HOME_CONTENT.seo.title, HOME_CONTENT.seo.description);

  const [activeCapabilityId, setActiveCapabilityId] = React.useState<string>(
    HOME_CONTENT.capabilities.items[0].id
  );
  const [modalCapability, setModalCapability] = React.useState<CapabilityItem | null>(null);

  return (
    <div className="overflow-hidden">
      {/* SECTION 1: HERO (Linear-inspired atmospheric dark canvas + AlgoSec wave/node animation) */}
      <section className="relative overflow-hidden bg-nsa-navy pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-hero-radial" />
        <div
          className="pointer-events-none absolute left-1/2 top-24 h-80 w-[860px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: 'linear-gradient(90deg, #168BFF, #37C5E8)' }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-nsa-cyan/30 bg-nsa-dark/80 px-3.5 py-1.5 text-xs font-medium text-nsa-cyan backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-nsa-cyan animate-pulse" />
                <span>{HOME_CONTENT.hero.badge}</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Intelligent Security.{' '}
                <span className="text-gradient-accent">Complete Network Visibility.</span>
              </h1>

              <p className="mt-6 text-lg font-medium leading-relaxed text-slate-200 sm:text-xl">
                {HOME_CONTENT.hero.supportingDescription}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400">
                {HOME_CONTENT.hero.additionalDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#platform-capabilities"
                  className="inline-flex items-center gap-2 rounded-xl bg-nsa-blue px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all duration-200 hover:bg-nsa-cyan hover:text-nsa-navy"
                >
                  <span>{HOME_CONTENT.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all duration-200 hover:border-nsa-cyan/60 hover:bg-white/10"
                >
                  <span>{HOME_CONTENT.hero.secondaryCta}</span>
                </button>
              </div>
            </motion.div>

            {/* Hero Right Animated Network Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <NetworkVisualization />
            </motion.div>
          </div>

          {/* Linear-style Sleek Platform Console Preview below Hero */}
          <PlatformPreviewFrame />
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION (Light Clean Enterprise Surface) */}
      <section className="relative bg-white py-20 text-nsa-navy sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-55" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-nsa-blue/25 bg-nsa-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-blue">
                {HOME_CONTENT.introduction.eyebrow}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-nsa-navy sm:text-4xl">
                {HOME_CONTENT.introduction.heading}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {HOME_CONTENT.introduction.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-nsa-blue">
                    Initial Focus
                  </div>
                  <div className="mt-1 text-sm font-bold text-nsa-navy">
                    Read-Only Security Auditing
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-nsa-blue">
                    Target Environments
                  </div>
                  <div className="mt-1 text-sm font-bold text-nsa-navy">
                    Cisco &amp; Fortinet Roadmap
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Custom Network Security Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-nsa-navy p-6 sm:p-8 text-white shadow-2xl">
                <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Network className="h-5 w-5 text-nsa-cyan" />
                    <span className="font-display text-sm font-bold">
                      Unified Visibility Model
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-nsa-cyan">
                    Connector → Intelligence
                  </span>
                </div>

                {/* Animated Architecture Schematic */}
                <div className="relative z-10 mt-6 grid grid-cols-3 gap-3 items-center">
                  <div className="space-y-3">
                    <div className="rounded-xl border border-white/15 bg-nsa-dark/80 p-3">
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        <Shield className="h-4 w-4 text-nsa-cyan" />
                        <span>Firewalls</span>
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-slate-400">
                        Policy &amp; ACLs
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-nsa-dark/80 p-3">
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        <Terminal className="h-4 w-4 text-nsa-blue" />
                        <span>Network Devices</span>
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-slate-400">
                        Config Snapshots
                      </div>
                    </div>
                  </div>

                  {/* Center Flow Bridge */}
                  <div className="flex flex-col items-center justify-center text-center px-1">
                    <motion.div
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl border border-nsa-cyan/50 bg-nsa-blue/20 shadow-glow-cyan"
                    >
                      <Lock className="h-6 w-6 text-nsa-cyan" />
                    </motion.div>
                    <span className="mt-2 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                      Customer-Side Connector
                    </span>
                    <div className="mt-1 h-0.5 w-full bg-gradient-to-r from-nsa-blue via-nsa-cyan to-nsa-blue" />
                  </div>

                  {/* Right Output Stack */}
                  <div className="space-y-3">
                    <div className="rounded-xl border border-nsa-cyan/30 bg-nsa-dark/90 p-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-nsa-cyan">
                        <Eye className="h-4 w-4" />
                        <span>Visibility</span>
                      </div>
                      <div className="mt-1 text-[10px] text-slate-300">Centralized View</div>
                    </div>
                    <div className="rounded-xl border border-nsa-blue/35 bg-nsa-dark/90 p-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                        <Sparkles className="h-4 w-4" />
                        <span>Insights</span>
                      </div>
                      <div className="mt-1 text-[10px] text-slate-300">Structured Findings</div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-6 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-slate-300">
                  Designed to replace fragmented manual reviews with repeatable, non-intrusive
                  configuration assessment.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PLATFORM CAPABILITIES (Image 2 Node-Tree Showcase + 6 Premium Feature Cards) */}
      <section
        id="platform-capabilities"
        className="relative scroll-mt-20 overflow-hidden bg-nsa-navy py-20 text-white sm:py-24"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-75" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-linear-glow" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-nsa-cyan/30 bg-nsa-dark/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-cyan">
              {HOME_CONTENT.capabilities.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {HOME_CONTENT.capabilities.heading}
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              {HOME_CONTENT.capabilities.subheading}
            </p>
          </div>

          {/* Interactive Node Tree + Stacked Card Deck (Reference Image 2 Animation) */}
          <div className="mt-14">
            <CapabilityTreeShowcase
              capabilities={HOME_CONTENT.capabilities.items}
              activeId={activeCapabilityId}
              onSelect={setActiveCapabilityId}
            />
          </div>

          {/* 6 Feature Cards Grid */}
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HOME_CONTENT.capabilities.items.map((capability, idx) => (
              <FeatureCard
                key={capability.id}
                capability={capability}
                index={idx}
                isSelected={activeCapabilityId === capability.id}
                onLearnMore={(cap) => {
                  setActiveCapabilityId(cap.id);
                  setModalCapability(cap);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS (4-Step Animated Workflow) */}
      <section className="relative bg-nsa-light py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-nsa-blue/25 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-blue">
              {HOME_CONTENT.howItWorks.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-nsa-navy sm:text-4xl">
              {HOME_CONTENT.howItWorks.heading}
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              {HOME_CONTENT.howItWorks.description}
            </p>
          </div>

          {/* Connected Workflow Nodes */}
          <div className="relative mt-14">
            {/* Horizontal Animated Connector Line on Desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 right-10 top-12 hidden h-0.5 bg-slate-200 lg:block"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="h-full origin-left bg-gradient-to-r from-nsa-blue via-nsa-cyan to-nsa-blue"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {HOME_CONTENT.howItWorks.steps.map((step, idx) => (
                <motion.div
                  key={step.stepNumber}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card-light transition-all hover:-translate-y-1 hover:border-nsa-blue/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-nsa-navy font-mono text-sm font-bold text-nsa-cyan shadow-md ring-4 ring-nsa-light">
                        0{idx + 1}
                      </div>
                      <span className="font-mono text-xs font-bold tracking-wider text-nsa-blue">
                        {step.stepNumber}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-extrabold tracking-tight text-nsa-navy">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    {step.detail}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: TECHNOLOGY ECOSYSTEM (Cisco & Fortinet Initial Targets) */}
      <section className="relative bg-white py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-nsa-blue/25 bg-nsa-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-blue">
              {HOME_CONTENT.ecosystem.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-nsa-navy sm:text-4xl">
              {HOME_CONTENT.ecosystem.heading}
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              {HOME_CONTENT.ecosystem.description}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {HOME_CONTENT.ecosystem.targets.map((target, idx) => (
              <motion.div
                key={target.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative overflow-hidden rounded-3xl border border-slate-200 bg-nsa-light p-8 transition-all hover:border-nsa-blue/40 hover:shadow-card-light"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-nsa-navy text-nsa-cyan font-display text-lg font-extrabold">
                      {target.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-nsa-navy">
                        {target.name}
                      </h3>
                      <p className="text-xs font-medium text-slate-500">{target.focusArea}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-nsa-blue/30 bg-white px-3 py-1 text-xs font-semibold text-nsa-blue">
                    {target.badge}
                  </span>
                </div>

                <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600">
                  {target.summary}
                </p>

                <div className="mt-6 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-500">
                  <span className="font-semibold text-nsa-navy">Development Status: </span>
                  {target.note}
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm font-medium text-slate-500">
            {HOME_CONTENT.ecosystem.footnote}
          </p>
        </div>
      </section>

      {/* SECTION 6: WHY NSA */}
      <section className="relative bg-nsa-light py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-nsa-blue/25 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-blue">
                {HOME_CONTENT.whyNsa.eyebrow}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-nsa-navy sm:text-4xl">
                {HOME_CONTENT.whyNsa.heading}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-nsa-blue hover:text-nsa-navy transition-colors"
            >
              <span>Explore Intended Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_CONTENT.whyNsa.benefits.map((benefit, idx) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card-light"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nsa-blue/10 text-nsa-blue">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-nsa-navy">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FUTURE VISION (Dark Futuristic Network Intelligence Visualization) */}
      <section className="relative overflow-hidden bg-nsa-dark py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
        <div
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #37C5E8, transparent 70%)' }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-nsa-cyan/30 bg-nsa-navy/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-cyan">
                {HOME_CONTENT.futureVision.eyebrow}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {HOME_CONTENT.futureVision.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {HOME_CONTENT.futureVision.description}
              </p>
              <p className="mt-5 rounded-2xl border border-white/10 bg-nsa-navy/60 px-4 py-3 text-xs leading-relaxed text-slate-400">
                {HOME_CONTENT.futureVision.disclaimer}
              </p>
            </motion.div>

            {/* Futuristic Network Intelligence Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-nsa-navy/90 p-6 sm:p-8 shadow-card-dark">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <Radio className="h-4 w-4 text-nsa-cyan animate-pulse" />
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-200">
                      Future Security Ecosystem Concept
                    </span>
                  </div>
                  <span className="rounded-full bg-nsa-blue/20 px-2.5 py-0.5 font-mono text-[10px] text-nsa-cyan border border-nsa-cyan/30">
                    Roadmap Direction
                  </span>
                </div>

                {/* Concentric Orbit Graphic */}
                <div className="relative my-6 flex h-64 items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                    className="absolute h-56 w-56 rounded-full border border-dashed border-nsa-cyan/30"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="absolute h-40 w-40 rounded-full border border-nsa-blue/40"
                  />
                  <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-nsa-cyan/50 bg-nsa-dark shadow-glow-cyan">
                    <Cpu className="h-7 w-7 text-nsa-cyan" />
                    <span className="mt-1 font-mono text-[10px] font-bold text-white">
                      AI INSIGHTS
                    </span>
                  </div>

                  {/* Orbiting concept labels */}
                  <div className="absolute left-2 top-6 rounded-xl border border-white/15 bg-nsa-dark/90 px-3 py-2 text-xs font-medium text-slate-200">
                    <Layers className="inline mr-1.5 h-3.5 w-3.5 text-nsa-cyan" />
                    Expanded Vendors
                  </div>
                  <div className="absolute right-2 top-8 rounded-xl border border-white/15 bg-nsa-dark/90 px-3 py-2 text-xs font-medium text-slate-200">
                    <Sparkles className="inline mr-1.5 h-3.5 w-3.5 text-nsa-blue" />
                    Contextual Guidance
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl border border-nsa-cyan/30 bg-nsa-dark/90 px-3.5 py-2 text-xs font-medium text-nsa-cyan">
                    Proactive Posture Visibility
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CALL TO ACTION */}
      <CTASection
        heading={HOME_CONTENT.finalCta.heading}
        description={HOME_CONTENT.finalCta.description}
        primaryLabel={HOME_CONTENT.finalCta.primaryCta}
        primaryTo="/support#contact"
        secondaryLabel={HOME_CONTENT.finalCta.secondaryCta}
        onSecondaryClick={onOpenDemo}
      />

      {/* Capability Learn More Modal */}
      <CapabilityDetailModal
        capability={modalCapability}
        onClose={() => setModalCapability(null)}
        onRequestDemo={onOpenDemo}
      />
    </div>
  );
};
