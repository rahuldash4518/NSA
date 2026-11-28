import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Compass, Search } from 'lucide-react';

interface SectionAnchor {
  id: string;
  label: string;
}

const ROUTE_SECTIONS: Record<string, SectionAnchor[]> = {
  '/': [
    { id: 'top', label: 'Hero & Console' },
    { id: 'platform-capabilities', label: 'Capabilities' },
  ],
  '/services': [
    { id: 'network-security-auditing', label: '01 Auditing' },
    { id: 'configuration-assessment', label: '02 Config' },
    { id: 'compliance-assessment', label: '03 Compliance' },
    { id: 'ai-assisted-insights', label: '06 AI Insights' },
  ],
  '/support': [
    { id: 'contact', label: 'Contact Form' },
    { id: 'faq', label: 'FAQ' },
  ],
};

interface QuickNavDockProps {
  onOpenCommandPalette: () => void;
}

/**
 * Compact floating in-app navigation dock for instant command search,
 * section jumping on long pages, and scroll-to-top.
 */
export const QuickNavDock: React.FC<QuickNavDockProps> = ({ onOpenCommandPalette }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const sections = ROUTE_SECTIONS[pathname] || [];

  const handleJump = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`${pathname}#${id}`);
    }
  };

  return (
    <div
      aria-label="In-App Quick Navigation Dock"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-2xl border border-white/15 bg-nsa-navy/90 p-1.5 shadow-[0_14px_40px_-10px_rgba(2,8,20,0.8)] backdrop-blur-xl"
    >
      <button
        type="button"
        onClick={onOpenCommandPalette}
        className="inline-flex items-center gap-2 rounded-xl bg-nsa-dark px-3 py-2 text-xs font-semibold text-white border border-white/10 hover:border-nsa-cyan/50 hover:text-nsa-cyan transition-colors"
        title="Open In-App Navigation Tool (Ctrl+K)"
      >
        <Search className="h-3.5 w-3.5 text-nsa-cyan" />
        <span className="hidden sm:inline">Quick Jump</span>
        <kbd className="hidden md:inline rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
          Ctrl+K
        </kbd>
      </button>

      {sections.length > 0 && (
        <div className="hidden lg:flex items-center gap-1 border-l border-white/10 pl-2">
          <Compass className="h-3.5 w-3.5 text-slate-400 mr-1" />
          {sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => handleJump(sec.id)}
              className="rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              {sec.label}
            </button>
          ))}
        </div>
      )}

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-nsa-blue text-white hover:bg-nsa-cyan hover:text-nsa-navy transition-colors"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};
