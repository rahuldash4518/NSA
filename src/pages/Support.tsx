import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Cpu, Handshake, HelpCircle, Mail } from 'lucide-react';
import { SUPPORT_CONTENT } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { ContactForm } from '../components/ContactForm';
import { FAQAccordion } from '../components/FAQAccordion';

const CHANNEL_ICONS = {
  general: Mail,
  business: Briefcase,
  technical: Cpu,
  partnerships: Handshake,
};

export const Support: React.FC = () => {
  usePageMeta(SUPPORT_CONTENT.seo.title, SUPPORT_CONTENT.seo.description);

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
              {SUPPORT_CONTENT.hero.eyebrow}
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {SUPPORT_CONTENT.hero.heading}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              {SUPPORT_CONTENT.hero.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="scroll-mt-24 bg-nsa-light py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Side: Get in Touch + Editable Contact Placeholders */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-nsa-blue">
                Contact Channels
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-nsa-navy">
                {SUPPORT_CONTENT.contact.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {SUPPORT_CONTENT.contact.description}
              </p>

              <div className="mt-8 space-y-4">
                {SUPPORT_CONTENT.contact.channels.map((channel) => {
                  const Icon =
                    CHANNEL_ICONS[channel.id as keyof typeof CHANNEL_ICONS] ?? Mail;
                  return (
                    <div
                      key={channel.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-nsa-blue/10 text-nsa-blue">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display text-sm font-bold text-nsa-navy">
                            {channel.label}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {channel.description}
                          </p>
                          <div className="mt-2 inline-block rounded-lg border border-dashed border-slate-300 bg-nsa-light px-2.5 py-1 font-mono text-[11px] text-slate-600">
                            {channel.placeholderValue}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Validated Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="bg-white py-20 text-nsa-navy sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-nsa-blue/25 bg-nsa-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-nsa-blue">
              <HelpCircle className="h-3.5 w-3.5" />
              Frequently Asked Questions
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-nsa-navy sm:text-4xl">
              Answers About NSA &amp; Our Platform
            </h2>
          </div>

          <div className="mt-12">
            <FAQAccordion items={SUPPORT_CONTENT.faqs} />
          </div>
        </div>
      </section>
    </div>
  );
};
