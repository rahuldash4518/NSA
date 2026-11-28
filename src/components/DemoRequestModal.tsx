import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, Loader2, X } from 'lucide-react';
import { NSALogo } from './NSALogo';
import { submitEnquiry } from '../services/enquiryService';

interface DemoRequestModalProps {
  open: boolean;
  onClose: () => void;
}

export const DemoRequestModal: React.FC<DemoRequestModalProps> = ({ open, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [environmentFocus, setEnvironmentFocus] = useState('Cisco & Fortinet');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const resetAndClose = () => {
    setError(null);
    setSubmittedRef(null);
    setFullName('');
    setCompanyName('');
    setBusinessEmail('');
    setNotes('');
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !companyName.trim() || !businessEmail.trim()) {
      setError('Please complete your name, company name, and business email.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(businessEmail.trim())) {
      setError('Please provide a valid business email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        fullName,
        companyName,
        businessEmail,
        enquiryType: 'Prototype Demo Request',
        subject: `Demo Request — ${environmentFocus}`,
        message: notes || 'Requested platform walkthrough.',
        source: 'demo-modal',
      });
      setSubmittedRef(res.referenceId);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-nsa-navy/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-nsa-dark shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-nsa-navy/70 px-6 py-4">
              <NSALogo variant="dark" size="sm" />
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {submittedRef ? (
                <div className="py-4 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-nsa-cyan/15 text-nsa-cyan border border-nsa-cyan/30">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Demo Request Recorded</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Thank you, <span className="font-semibold text-white">{fullName}</span>. Your
                    prototype walkthrough request has been captured in the frontend simulation.
                  </p>
                  <div className="rounded-xl border border-white/10 bg-nsa-navy/70 p-3 text-xs text-slate-400">
                    Simulated Reference ID:{' '}
                    <span className="font-mono text-nsa-cyan">{submittedRef}</span>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Note: Actual message transmission requires future backend service integration.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-2 inline-flex items-center justify-center rounded-xl bg-nsa-blue px-6 py-2.5 text-sm font-semibold text-white hover:bg-nsa-cyan hover:text-nsa-navy transition-colors"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-nsa-cyan/30 bg-nsa-cyan/10 px-2.5 py-0.5 text-[11px] font-medium text-nsa-cyan">
                      Early Platform Evaluation
                    </span>
                    <h2 id="demo-modal-title" className="mt-2.5 text-xl font-bold text-white">
                      Request a Platform Walkthrough
                    </h2>
                    <p className="mt-1 text-sm text-slate-300">
                      Discuss NSA&apos;s prototype capabilities, read-only auditing workflow, and
                      initial Cisco and Fortinet focus.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                    {error && (
                      <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="w-full rounded-xl border border-white/15 bg-nsa-navy/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-nsa-cyan focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Organization Name"
                          className="w-full rounded-xl border border-white/15 bg-nsa-navy/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-nsa-cyan focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Business Email *
                        </label>
                        <input
                          type="email"
                          value={businessEmail}
                          onChange={(e) => setBusinessEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-white/15 bg-nsa-navy/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-nsa-cyan focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Network Focus
                        </label>
                        <select
                          value={environmentFocus}
                          onChange={(e) => setEnvironmentFocus(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-nsa-navy/75 px-3.5 py-2.5 text-sm text-white focus:border-nsa-cyan focus:outline-none"
                        >
                          <option value="Cisco & Fortinet">Cisco &amp; Fortinet</option>
                          <option value="Cisco Environments">Cisco Environments</option>
                          <option value="Fortinet Environments">Fortinet Environments</option>
                          <option value="Multi-Vendor / Other">Multi-Vendor / Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Areas of Interest (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share what you'd like to explore (e.g., configuration auditing, compliance checks, pilot collaboration)..."
                        className="w-full rounded-xl border border-white/15 bg-nsa-navy/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-nsa-cyan focus:outline-none resize-none"
                      />
                    </div>

                    <div className="flex items-start gap-2 rounded-xl border border-white/10 bg-nsa-navy/50 px-3 py-2.5 text-[11px] text-slate-400">
                      <Info className="h-4 w-4 shrink-0 text-nsa-cyan mt-0.5" />
                      <span>
                        Frontend demonstration mode: submitting validates input and simulates a
                        confirmation state without transmitting data to a backend server.
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-nsa-blue px-5 py-3 text-sm font-semibold text-white shadow-glow-blue transition-all hover:bg-nsa-cyan hover:text-nsa-navy disabled:opacity-60"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>{submitting ? 'Submitting Request...' : 'Submit Demo Request'}</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
