import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, LayoutDashboard, LogIn, Menu, Search, X } from 'lucide-react';
import { NSALogo } from './NSALogo';
import { NAV_LINKS } from '../data/siteContent';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenNavigator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo, onOpenNavigator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`relative flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6 transition-all duration-300 ${
            scrolled
              ? 'bg-nsa-navy/90 border border-white/15 shadow-[0_16px_40px_-12px_rgba(2,8,20,0.75)] backdrop-blur-xl'
              : 'bg-nsa-dark/55 border border-white/10 backdrop-blur-md'
          }`}
        >
          {/* Left: NSA Logo */}
          <Link
            to="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-nsa-cyan rounded-lg"
            aria-label="NSA Home"
          >
            <NSALogo variant="dark" size="md" />
          </Link>

          {/* Center: Exactly Four Main Headings */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="navActiveIndicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-nsa-blue via-nsa-cyan to-nsa-blue shadow-[0_0_10px_rgba(55,197,232,0.8)]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right: In-App Navigator + Log In / Workspace + Request a Demo */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenNavigator}
              aria-label="Open In-App Navigation Tool"
              title="In-App Navigation Tool (Ctrl+K)"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-2.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-nsa-cyan/50 hover:text-white"
            >
              <Search className="h-3.5 w-3.5 text-nsa-cyan" />
              <span className="hidden xl:inline">Navigate</span>
              <kbd className="hidden sm:inline rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                ⌘K
              </kbd>
            </button>

            {isAuthenticated && user ? (
              <Link
                to="/portal"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-nsa-cyan/40 bg-nsa-cyan/10 px-3 py-2 text-xs font-semibold text-nsa-cyan transition-colors hover:bg-nsa-cyan hover:text-nsa-navy"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                <span>Workspace</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <LogIn className="h-3.5 w-3.5 text-nsa-cyan" />
                <span>Log In</span>
              </Link>
            )}

            <button
              type="button"
              onClick={onOpenDemo}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-nsa-blue px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_0_24px_-4px_rgba(22,139,255,0.65)] transition-all duration-200 hover:bg-nsa-cyan hover:text-nsa-navy hover:shadow-[0_0_28px_-2px_rgba(55,197,232,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-nsa-cyan"
            >
              <span>Request a Demo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-nsa-cyan"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-2xl border border-white/15 bg-nsa-navy/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-nsa-blue/20 text-white border border-nsa-blue/40'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-50" />
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
                <Link
                  to={isAuthenticated ? '/portal' : '/login'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  {isAuthenticated ? (
                    <>
                      <LayoutDashboard className="h-4 w-4 text-nsa-cyan" />
                      <span>Workspace Portal</span>
                    </>
                  ) : (
                    <>
                      <LogIn className="h-4 w-4 text-nsa-cyan" />
                      <span>Log In</span>
                    </>
                  )}
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenDemo();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-nsa-blue px-4 py-3 text-sm font-semibold text-white shadow-glow-blue hover:bg-nsa-cyan hover:text-nsa-navy transition-colors"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
