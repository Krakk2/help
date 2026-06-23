/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import BriefingHeader from './components/BriefingHeader';
import InteractiveMap from './components/InteractiveMap';
import EconomicAnalysis from './components/EconomicAnalysis';
import MinskSplit from './components/MinskSplit';
import KremlinZugzwang from './components/KremlinZugzwang';
import ScenarioMatrix from './components/ScenarioMatrix';
import ConclusionSection from './components/ConclusionSection';
import SourcesList from './components/SourcesList';
import { Shield, Eye, FileText, ChevronUp, Globe } from 'lucide-react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Sticky Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-[#0a0a0b]/85 backdrop-blur-md border-b border-zinc-900 px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-base font-sans shadow-md shadow-blue-500/10">
              Г
            </div>
            <div>
              <span className="text-xs font-mono font-bold tracking-wider text-blue-500 block">ГЕОПОЛИТИЧЕСКИЙ АНАЛИЗ</span>
              <span className="text-xs text-zinc-300 font-bold font-sans">Кризис на Границе 2026</span>
            </div>
          </div>

          {/* Nav links */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-mono text-zinc-400">
            <a href="#interactive-map" className="hover:text-blue-400 transition-colors">Интерактивная карта</a>
            <a href="#economic-fuel" className="hover:text-blue-400 transition-colors">Белорусский транзит</a>
            <a href="#minsk-split" className="hover:text-blue-400 transition-colors">Раскол в Минске</a>
            <a href="#kremlin-zugzwang" className="hover:text-blue-400 transition-colors">Давление Кремля</a>
            <a href="#scenario-matrix" className="hover:text-blue-400 transition-colors">Сценарии 26 июня</a>
            <a href="#conclusion" className="hover:text-blue-400 transition-colors">Заключение</a>
            <a href="#sources" className="hover:text-blue-400 transition-colors text-zinc-300 border border-zinc-800 px-2.5 py-1 rounded-full hover:border-zinc-750 bg-zinc-900/40">Источники</a>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            <span className="text-[10px] sm:text-xs">АНАЛИТИЧЕСКАЯ СПРАВКА</span>
          </div>
        </div>
      </nav>

      {/* Main Sections */}
      <main className="flex-1">
        <BriefingHeader />
        
        <InteractiveMap />
        
        <EconomicAnalysis />
        
        <MinskSplit />
        
        <KremlinZugzwang />
        
        <ScenarioMatrix />
        
        <ConclusionSection />
        
        <SourcesList />
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a0b] text-zinc-600 text-xs py-12 border-t border-zinc-900 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-1.5 font-bold text-zinc-400 font-sans">
              <Globe className="w-4 h-4 text-blue-500" />
              <span>Геополитический мониторинг</span>
            </div>
            <p className="font-sans">Сводный интерактивный материал на основе открытых данных разведсообщества и прессы.</p>
          </div>
          
          <div className="flex items-center gap-4 font-mono text-[10px] text-zinc-600">
            <span>ВРЕМЯ: СИСТЕМНОЕ (2026)</span>
            <span>•</span>
            <span>СТАТУС: ВЕРИФИЦИРОВАНО</span>
          </div>
        </div>
      </footer>

      {/* Scroll to Top floating Button */}
      {showScrollTop && (
        <button
          id="btn-scroll-to-top"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all"
          title="Вернуться наверх"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
