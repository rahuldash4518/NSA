import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Lock,
  LogOut,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePageMeta } from '../hooks/usePageMeta';

type PortalTab = 'overview' | 'cisco' | 'fortinet';

export const Portal: React.FC = () => {
  usePageMeta(
    'Workspace Portal | NSA Prototype Preview',
    'Simulated authenticated workspace preview for the NSA network security compliance platform.'
  );

  const { user, isAuthenticated, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<PortalTab>('overview');

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-nsa-navy pt-28 pb-20 text-white sm:pt-32">
      <div className="pointer-events-none fixed inset-0 bg-grid-dark opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Workspace Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="linear-glass flex flex-col justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-nsa-cyan/35 bg-nsa-cyan/10 px-3 py-0.5 font-mono text-[11px] text-nsa-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-nsa-cyan animate-pulse" />
                Simulated Prototype Workspace
              </span>
              <span className="font-mono text-xs text-slate-400">{user.email}</span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              {user.role} · {user.organization}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/services"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              View Service Roadmap
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/20 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </motion.div>

        {/* Sub-Navigation Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {[
            { id: 'overview', label: 'Architecture Overview', icon: Eye },
            { id: 'cisco', label: 'Cisco Target Profile', icon: Server },
            { id: 'fortinet', label: 'Fortinet Target Profile', icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as PortalTab)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-nsa-blue text-white shadow-glow-blue'
                    : 'border border-white/10 bg-nsa-dark/70 text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Workspace Content Panels */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="linear-card rounded-3xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <h2 className="font-display text-lg font-bold text-white">
                  {activeTab === 'overview'
                    ? 'Read-Only Auditing Pipeline (Illustrative Preview)'
                    : activeTab === 'cisco'
                      ? 'Cisco Environment Assessment Preview'
                      : 'Fortinet Environment Assessment Preview'}
                </h2>
                <span className="font-mono text-[11px] text-nsa-cyan">
                  No Live Device Connection
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    id: activeTab === 'fortinet' ? 'FG-CHK-01' : 'NSA-AUD-01',
                    title:
                      activeTab === 'fortinet'
                        ? 'Administrative Interface Access Hardening'
                        : 'Management Plane Protocol & ACL Boundary Check',
                    status: 'Attention',
                    detail:
                      'Demonstrates how NSA flags management exposure for engineering review.',
                  },
                  {
                    id: activeTab === 'fortinet' ? 'FG-CHK-02' : 'NSA-AUD-02',
                    title:
                      activeTab === 'fortinet'
                        ? 'Firewall Policy Consistency & Shadowed Rules'
                        : 'Permissive Inbound Rule & Segmentation Review',
                    status: 'Review',
                    detail:
                      'Highlights rule ordering and broad source/destination patterns cleanly.',
                  },
                  {
                    id: activeTab === 'fortinet' ? 'FG-CHK-03' : 'NSA-AUD-03',
                    title: 'Structured Compliance Baseline Alignment',
                    status: 'Aligned',
                    detail:
                      'Maps collected configuration snapshots against configurable baseline checks.',
                  },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-nsa-navy/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-nsa-cyan">{item.id}</span>
                        <span className="text-sm font-semibold text-white">{item.title}</span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                          item.status === 'Aligned'
                            ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                            : item.status === 'Review'
                              ? 'border-nsa-blue/40 bg-nsa-blue/15 text-blue-300'
                              : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
                        }`}
                      >
                        {item.status === 'Aligned' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <AlertTriangle className="h-3 w-3" />
                        )}
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Status Rail */}
          <div className="lg:col-span-4 space-y-5">
            <div className="linear-card rounded-3xl p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-nsa-cyan">
                <Lock className="h-4 w-4" />
                <span>Connector Posture</span>
              </div>
              <div className="mt-4 space-y-3 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-nsa-navy/70 px-3.5 py-3">
                  <span className="flex items-center gap-2 text-slate-300">
                    <Network className="h-4 w-4 text-nsa-cyan" />
                    Customer-Side Connector
                  </span>
                  <span className="font-mono text-slate-400">Simulated</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-nsa-navy/70 px-3.5 py-3">
                  <span className="flex items-center gap-2 text-slate-300">
                    <ClipboardCheck className="h-4 w-4 text-nsa-blue" />
                    Auditing Mode
                  </span>
                  <span className="font-mono text-emerald-300">Read-Only</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-nsa-navy/70 px-3.5 py-3">
                  <span className="flex items-center gap-2 text-slate-300">
                    <Sparkles className="h-4 w-4 text-nsa-cyan" />
                    AI Insights Layer
                  </span>
                  <span className="font-mono text-nsa-cyan">Planned</span>
                </div>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                This portal demonstrates the authenticated frontend layout. Live device polling and
                backend persistence will be wired in future phases.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
