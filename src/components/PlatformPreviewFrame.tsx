import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Eye, Lock, Server, Sparkles } from 'lucide-react';

type VendorKey = 'cisco' | 'fortinet';

const CONSOLE_VIEWS: Record<
  VendorKey,
  {
    vendorLabel: string;
    connectorState: string;
    scope: string;
    observations: {
      id: string;
      check: string;
      category: string;
      severity: 'Review' | 'Attention' | 'Aligned';
      insight: string;
    }[];
  }
> = {
  cisco: {
    vendorLabel: 'Cisco Target Profile (Prototype)',
    connectorState: 'Read-Only Snapshot Model',
    scope: 'IOS / ASA Configuration Structure',
    observations: [
      {
        id: 'NSA-C01',
        check: 'Management Plane SSH Protocol & Access Policy',
        category: 'Access Hardening',
        severity: 'Aligned',
        insight: 'Structured check verifies encrypted VTY access restrictions.',
      },
      {
        id: 'NSA-C02',
        check: 'Perimeter ACL Broad Source / Any-Service Rule',
        category: 'Policy Analysis',
        severity: 'Attention',
        insight: 'Highlights overly permissive rules for engineering review.',
      },
      {
        id: 'NSA-C03',
        check: 'SNMP Community & Logging Destination Consistency',
        category: 'Audit Baseline',
        severity: 'Review',
        insight: 'Flags legacy configuration patterns against baseline policy.',
      },
    ],
  },
  fortinet: {
    vendorLabel: 'Fortinet Target Profile (Prototype)',
    connectorState: 'Read-Only Snapshot Model',
    scope: 'FortiGate Security Policy & System Config',
    observations: [
      {
        id: 'NSA-F01',
        check: 'Administrative Interface Exposure on External Ports',
        category: 'Perimeter Exposure',
        severity: 'Attention',
        insight: 'Detects management services enabled on untrusted interfaces.',
      },
      {
        id: 'NSA-F02',
        check: 'Firewall Policy Logging & Shadowed Rule Order',
        category: 'Policy Hygiene',
        severity: 'Review',
        insight: 'Surfaces unlogged or shadowed rules for structured cleanup.',
      },
      {
        id: 'NSA-F03',
        check: 'TLS / Administrative Authentication Policy Baseline',
        category: 'Compliance Check',
        severity: 'Aligned',
        insight: 'Confirms alignment with selected internal configuration criteria.',
      },
    ],
  },
};

/**
 * Linear-inspired dark atmospheric console preview frame illustrating
 * how NSA organizes read-only multi-vendor auditing findings.
 */
export const PlatformPreviewFrame: React.FC = () => {
  const [activeVendor, setActiveVendor] = useState<VendorKey>('cisco');
  const view = CONSOLE_VIEWS[activeVendor];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto mt-14 max-w-6xl"
    >
      {/* Ambient glow behind frame */}
      <div
        className="pointer-events-none absolute -inset-x-8 -top-10 h-44 rounded-full blur-3xl opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(22,139,255,0.55), rgba(55,197,232,0.2), transparent 70%)',
        }}
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#061224]/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        {/* Window Top Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-nsa-navy/90 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <span className="hidden sm:inline-block h-4 w-px bg-white/10" />
            <span className="font-mono text-xs text-slate-300">
              NSA Security Intelligence Console ·{' '}
              <span className="text-nsa-cyan">Simulated Prototype Interface</span>
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-nsa-dark/80 p-1">
            {(['cisco', 'fortinet'] as VendorKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveVendor(key)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold capitalize transition-all ${
                  activeVendor === key
                    ? 'bg-nsa-blue text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {key} Target
              </button>
            ))}
          </div>
        </div>

        {/* Console Workspace Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Rail */}
          <div className="border-b border-white/10 bg-nsa-navy/40 p-5 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-nsa-cyan">
              <Eye className="h-3.5 w-3.5" />
              <span>Architecture Preview</span>
            </div>
            <h3 className="mt-2 text-base font-bold text-white">{view.vendorLabel}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Demonstrates how collected configuration snapshots are normalized into structured
              compliance &amp; risk observations.
            </p>

            <div className="mt-5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <span className="flex items-center gap-2 text-slate-300">
                  <Lock className="h-3.5 w-3.5 text-nsa-cyan" />
                  Connector Mode
                </span>
                <span className="font-mono text-[11px] text-emerald-300">Read-Only</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <span className="flex items-center gap-2 text-slate-300">
                  <Server className="h-3.5 w-3.5 text-nsa-blue" />
                  Target Scope
                </span>
                <span className="font-mono text-[11px] text-slate-200">{view.scope}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <span className="flex items-center gap-2 text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-nsa-cyan" />
                  Insight Layer
                </span>
                <span className="font-mono text-[11px] text-nsa-cyan">AI-Assisted Roadmap</span>
              </div>
            </div>
          </div>

          {/* Right Findings Table */}
          <div className="p-5 sm:p-6 lg:col-span-8">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Sample Structured Audit Observations (Illustrative)
              </span>
              <span className="font-mono text-[11px] text-slate-400">{view.connectorState}</span>
            </div>

            <div className="mt-4 space-y-3">
              {view.observations.map((obs) => {
                const badgeStyle =
                  obs.severity === 'Attention'
                    ? 'border-amber-400/30 bg-amber-400/10 text-amber-300'
                    : obs.severity === 'Review'
                      ? 'border-nsa-blue/40 bg-nsa-blue/15 text-blue-300'
                      : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300';

                return (
                  <div
                    key={obs.id}
                    className="rounded-xl border border-white/10 bg-white/[0.025] p-4 transition-colors hover:border-nsa-cyan/35"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-nsa-cyan">{obs.id}</span>
                        <span className="text-sm font-semibold text-white">{obs.check}</span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
                      >
                        {obs.severity === 'Aligned' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <AlertTriangle className="h-3 w-3" />
                        )}
                        {obs.severity}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                      <span>{obs.insight}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {obs.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
