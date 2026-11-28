import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { NSALogo } from '../components/NSALogo';

export const Login: React.FC = () => {
  usePageMeta(
    'Sign In | NSA Prototype Workspace',
    'Sign in to preview NSA’s frontend network security auditing and compliance workspace.'
  );

  const { isAuthenticated, signIn, signInAsDemo } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [resetNotice, setResetNotice] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/portal" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResetNotice(false);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await signIn(email, password, remember);
      navigate('/portal');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setError(null);
    setSubmitting(true);
    try {
      await signInAsDemo();
      navigate('/portal');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-nsa-navy pt-32 pb-20 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-hero-radial" />

      <div className="relative mx-auto max-w-md px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="linear-glass rounded-3xl p-7 sm:p-9"
        >
          <div className="flex flex-col items-center text-center">
            <NSALogo variant="dark" size="md" />
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-nsa-cyan/30 bg-nsa-cyan/10 px-3 py-0.5 font-mono text-[11px] text-nsa-cyan">
              Prototype Workspace Access
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              Sign In to NSA
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Preview the centralized network security auditing interface.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
            {error && (
              <div className="rounded-xl border border-rose-400/35 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200">
                {error}
              </div>
            )}

            {resetNotice && (
              <div className="rounded-xl border border-nsa-cyan/35 bg-nsa-cyan/10 px-3.5 py-2.5 text-xs text-nsa-cyan">
                Password recovery is simulated in this frontend prototype. Use any valid email and
                6+ character password, or click &ldquo;Continue with Prototype Preview&rdquo;.
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                Business Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-white/15 bg-nsa-navy/80 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder-slate-500 focus:border-nsa-cyan focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="block text-xs font-semibold text-slate-300">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setResetNotice(true)}
                  className="text-xs font-medium text-nsa-cyan hover:text-white transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/15 bg-nsa-navy/80 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-500 focus:border-nsa-cyan focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-white/20 bg-nsa-navy text-nsa-blue focus:ring-nsa-cyan"
              />
              <span>Keep prototype session active in this browser</span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-nsa-blue px-5 py-3 text-sm font-semibold text-white shadow-glow-blue transition-all hover:bg-nsa-cyan hover:text-nsa-navy disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
              <span>{submitting ? 'Signing In...' : 'Sign In'}</span>
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-slate-500">
            <span className="h-px flex-1 bg-white/10" />
            <span>or</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={handleDemoLogin}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-nsa-cyan/40 bg-nsa-cyan/10 px-5 py-3 text-sm font-semibold text-nsa-cyan transition-all hover:bg-nsa-cyan hover:text-nsa-navy disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4" />
            <span>Continue with Prototype Preview</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-5 flex items-start gap-2 rounded-xl border border-white/10 bg-nsa-navy/60 p-3 text-[11px] leading-relaxed text-slate-400">
            <Info className="h-4 w-4 shrink-0 text-nsa-cyan mt-0.5" />
            <span>
              Frontend-only authentication simulation: no backend identity server or credential
              database is connected in this phase.
            </span>
          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            Need assistance or pilot access?{' '}
            <Link to="/support#contact" className="font-semibold text-nsa-cyan hover:text-white">
              Contact NSA Support
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
};
