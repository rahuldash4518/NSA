import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoRequestModal } from './components/DemoRequestModal';
import { CommandNavigator } from './components/CommandNavigator';
import { QuickNavDock } from './components/QuickNavDock';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Support } from './pages/Support';
import { LegalPage } from './pages/LegalPage';
import { Login } from './pages/Login';
import { Portal } from './pages/Portal';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [navigatorOpen, setNavigatorOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setNavigatorOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollManager />
        <div className="flex min-h-screen flex-col bg-nsa-navy">
          <Navbar
            onOpenDemo={() => setDemoModalOpen(true)}
            onOpenNavigator={() => setNavigatorOpen(true)}
          />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home onOpenDemo={() => setDemoModalOpen(true)} />} />
              <Route path="/about" element={<About onOpenDemo={() => setDemoModalOpen(true)} />} />
              <Route path="/services" element={<Services />} />
              <Route path="/support" element={<Support />} />
              <Route path="/login" element={<Login />} />
              <Route path="/portal" element={<Portal />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/terms-of-use" element={<LegalPage type="terms" />} />
              <Route path="*" element={<Home onOpenDemo={() => setDemoModalOpen(true)} />} />
            </Routes>
          </main>

          <Footer onOpenDemo={() => setDemoModalOpen(true)} />
          <QuickNavDock onOpenCommandPalette={() => setNavigatorOpen(true)} />
          <CommandNavigator
            open={navigatorOpen}
            onClose={() => setNavigatorOpen(false)}
            onOpenDemo={() => setDemoModalOpen(true)}
          />
          <DemoRequestModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
