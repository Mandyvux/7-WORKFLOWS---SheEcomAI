import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Workflows } from './components/Workflows';
import { Bonus } from './components/Bonus';
import { Checklist } from './components/Checklist';
import { Footer } from './components/Footer';
import { WorkflowLibrary } from './components/WorkflowLibrary';
import { InfographicEbook } from './components/InfographicEbook';

type ViewState = 'landing' | 'library' | 'ebook';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('landing');

  const navigateToLibrary = () => {
    setCurrentView('library');
    window.scrollTo(0, 0);
  };

  const navigateToEbook = () => {
    setCurrentView('ebook');
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    setCurrentView('landing');
    window.scrollTo(0, 0);
  };

  if (currentView === 'ebook') {
    return <InfographicEbook onBack={navigateToHome} />;
  }

  return (
    <div className="antialiased text-gray-900 font-sans selection:bg-brand-200 selection:text-brand-900">
      <nav className="sticky top-0 z-50 w-full left-0 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 flex items-center print:hidden">
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
          <div 
            className="font-serif font-bold text-xl text-brand-700 flex items-center gap-2 cursor-pointer"
            onClick={navigateToHome}
          >
            <span>SheEcomAI</span>
          </div>
          <div className="hidden sm:flex gap-6 text-sm font-medium text-gray-600">
            {currentView === 'landing' ? (
              <>
                <a href="#workflows" className="hover:text-brand-700 transition-colors">7 Workflows</a>
                <button onClick={navigateToLibrary} className="hover:text-brand-700 transition-colors text-left">Template Library</button>
                <button onClick={navigateToEbook} className="text-brand-700 font-semibold hover:text-brand-800 transition-colors bg-brand-50 px-3 py-1 rounded-full">Tải PDF Ebook</button>
              </>
            ) : (
              <button onClick={navigateToHome} className="hover:text-brand-700 transition-colors">Quay về trang chủ</button>
            )}
          </div>
        </div>
      </nav>
      
      <main>
        {currentView === 'landing' ? (
          <>
            <Hero onNavigateToLibrary={navigateToLibrary} onNavigateToEbook={navigateToEbook} />
            <About />
            <Workflows />
            <Bonus />
            <Checklist />
            <Footer onNavigateToLibrary={navigateToLibrary} />
          </>
        ) : (
          <WorkflowLibrary onBack={navigateToHome} />
        )}
      </main>
    </div>
  );
};

export default App;