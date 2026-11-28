import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { NSALogo } from './NSALogo';
import { FOOTER_CONTENT, SITE_META } from '../data/siteContent';

interface FooterProps {
  onOpenDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDemo }) => {
  return (
    <footer className="relative border-t border-white/10 bg-nsa-navy text-slate-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-nsa-cyan/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Company Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block" aria-label="NSA Home">
              <NSALogo variant="dark" size="md" showTagline />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {FOOTER_CONTENT.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-nsa-cyan/25 bg-nsa-dark/70 px-3 py-1 text-xs font-medium text-nsa-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-nsa-cyan animate-pulse" />
              <span>{SITE_META.stageNotice}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {FOOTER_CONTENT.quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-400 transition-colors hover:text-nsa-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Solutions
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {FOOTER_CONTENT.solutions.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-slate-400 transition-colors hover:text-nsa-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {FOOTER_CONTENT.contactLinks.map((item) => (
                <li key={item.label}>
                  {item.path === '#demo' ? (
                    <button
                      type="button"
                      onClick={onOpenDemo}
                      className="inline-flex items-center gap-1.5 text-nsa-cyan font-medium transition-colors hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      className="group flex flex-col text-slate-400 transition-colors hover:text-white"
                    >
                      <span>{item.label}</span>
                      <span className="text-[11px] font-mono text-slate-500 group-hover:text-slate-400">
                        {item.placeholder}
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>{SITE_META.copyright}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-of-use" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
