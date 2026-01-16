import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Development } from './components/Development';
import { OpenPositions } from './components/OpenPositions';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { LanguageProvider } from './contexts/LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="bg-rds-background min-h-screen text-slate-800 font-sans selection:bg-rds-accent selection:text-white">
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Expertise />
          <Development />
          <OpenPositions />
          <Contact />
        </main>

        <Footer />
        <ChatWidget />
      </div>
    </LanguageProvider>
  );
};

export default App;