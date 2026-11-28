import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  CornerDownLeft,
  FileText,
  HelpCircle,
  Home,
  Layers,
  LayoutDashboard,
  LogIn,
  Search,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavCommandItem {
  id: string;
  label: string;
  category: 'Pages' | 'Page Sections' | 'Actions';
  description: string;
  path?: string;
  action?: 'demo' | 'login' | 'portal';
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface CommandNavigatorProps {
  open: boolean;
  onClose: () => void;
  onOpenDemo: () => void;
}

/**
 * In-App Navigation Tool (Command Palette, Ctrl/Cmd + K).
 * Enables instant keyboard-friendly navigation across all pages, sections, and actions.
 */
export const CommandNavigator: React.FC<CommandNavigatorProps> = ({
  open,
  onClose,
  onOpenDemo,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: NavCommandItem[] = useMemo(
    () => [
      {
        id: 'page-home',
        label: 'Home',
        category: 'Pages',
        description: 'Platform overview, architecture preview, and roadmap ecosystem',
        path: '/',
        keywords: 'home landing hero overview',
        icon: Home,
      },
      {
        id: 'page-about',
        label: 'About Us',
        category: 'Pages',
        description: 'NSA mission, vision, core values, technology approach, and journey',
        path: '/about',
        keywords: 'about company mission vision values journey',
        icon: Shield,
      },
      {
        id: 'page-services',
        label: 'Our Services',
        category: 'Pages',
        description: 'Six intended network security auditing & compliance capabilities',
        path: '/services',
        keywords: 'services auditing configuration compliance risk reporting ai',
        icon: Layers,
      },
      {
        id: 'page-support',
        label: 'Support & Contact',
        category: 'Pages',
        description: 'Enquiry form, contact placeholders, and FAQ accordion',
        path: '/support',
        keywords: 'support contact help faq enquiry',
        icon: HelpCircle,
      },
      {
        id: 'sec-capabilities',
        label: 'Platform Capabilities (Interactive Tree)',
        category: 'Page Sections',
        description: 'Explore multi-vendor visibility, auditing, compliance, and reporting',
        path: '/#platform-capabilities',
        keywords: 'capabilities features node tree visibility auditing',
        icon: Compass,
      },
      {
        id: 'sec-service-audit',
        label: 'Service 01: Network Security Auditing',
        category: 'Page Sections',
        description: 'Device configuration reviews and structured audit findings',
        path: '/services#network-security-auditing',
        keywords: 'network security auditing policy observations',
        icon: Layers,
      },
      {
        id: 'sec-service-ai',
        label: 'Service 06: AI-Assisted Security Insights',
        category: 'Page Sections',
        description: 'Planned intelligence layer for contextual finding explanations',
        path: '/services#ai-assisted-insights',
        keywords: 'ai intelligence insights recommendations',
        icon: Sparkles,
      },
      {
        id: 'sec-faq',
        label: 'Frequently Asked Questions',
        category: 'Page Sections',
        description: 'Answers on NSA stage, Cisco/Fortinet targets, and read-only auditing',
        path: '/support#faq',
        keywords: 'faq questions answers cisco fortinet commercial',
        icon: HelpCircle,
      },
      {
        id: 'sec-privacy',
        label: 'Privacy Policy (Draft)',
        category: 'Page Sections',
        description: 'Editable informational privacy notice',
        path: '/privacy-policy',
        keywords: 'privacy policy legal',
        icon: FileText,
      },
      {
        id: 'act-demo',
        label: 'Request a Demo',
        category: 'Actions',
        description: 'Open the interactive platform walkthrough request modal',
        action: 'demo',
        keywords: 'demo walkthrough request schedule',
        icon: Sparkles,
      },
      {
        id: 'act-auth',
        label: isAuthenticated ? 'Open Workspace Portal' : 'Sign In to NSA Portal',
        category: 'Actions',
        description: isAuthenticated
          ? 'View your active prototype workspace session'
          : 'Access the frontend prototype authentication & workspace preview',
        action: isAuthenticated ? 'portal' : 'login',
        keywords: 'login sign in portal workspace account auth',
        icon: isAuthenticated ? LayoutDashboard : LogIn,
      },
    ],
    [isAuthenticated]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const executeItem = (item: NavCommandItem) => {
    onClose();
    if (item.action === 'demo') {
      onOpenDemo();
      return;
    }
    if (item.action === 'login') {
      navigate('/login');
      return;
    }
    if (item.action === 'portal') {
      navigate('/portal');
      return;
    }
    if (item.path) {
      navigate(item.path);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      executeItem(filtered[activeIdx]);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="In-App Navigation Tool"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-nsa-navy/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-nsa-dark shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)]"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-nsa-navy/80 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-nsa-cyan" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, capability, service, FAQ, or login..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation tool"
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[380px] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400">
                  No matching destinations for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = idx === activeIdx;
                    const isCurrentRoute = item.path === location.pathname;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={() => executeItem(item)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'bg-nsa-blue/25 border border-nsa-cyan/40 text-white'
                              : 'border border-transparent text-slate-300 hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                                isActive
                                  ? 'border-nsa-cyan/40 bg-nsa-cyan/15 text-nsa-cyan'
                                  : 'border-white/10 bg-nsa-navy/70 text-slate-400'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-white truncate">
                                  {item.label}
                                </span>
                                <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                                  {item.category}
                                </span>
                                {isCurrentRoute && (
                                  <span className="rounded bg-nsa-cyan/20 px-1.5 py-0.5 font-mono text-[10px] text-nsa-cyan">
                                    Current
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-400 truncate">{item.description}</p>
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition-opacity ${
                              isActive ? 'text-nsa-cyan opacity-100' : 'opacity-0'
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Keyboard Footer Hint */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-nsa-navy/90 px-4 py-2.5 text-[11px] text-slate-400">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">
                    ↑↓
                  </kbd>
                  Navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="h-3 w-3" />
                  Open
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">
                    ESC
                  </kbd>
                  Close
                </span>
              </div>
              <span className="font-mono text-nsa-cyan">NSA In-App Navigator</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
