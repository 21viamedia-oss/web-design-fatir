import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { RoyalScribe } from './components/RoyalScribe';
import { Gallery } from './components/Gallery';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-deep-rose selection:text-white">
      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />
      
      <main>
        <Hero onExplore={() => scrollToSection('scribe')} />
        
        <RoyalScribe />
        
        <Gallery />
        
        {/* Simple Footer / Contact Placeholder */}
        <section id="contact" className="bg-midnight-blue text-white py-20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-display mb-8">Ready to Write Your Story?</h2>
            <p className="font-serif text-blue-200 mb-8 max-w-xl mx-auto">
              The gates of the Celestial Rose Palace are open. Send a raven, or simply fill out our digital parchment to reserve your date.
            </p>
            <button className="bg-gold-accent text-midnight-blue font-bold py-3 px-8 rounded-full hover:bg-white transition-colors duration-300 font-display tracking-widest">
              INQUIRE NOW
            </button>
            <div className="mt-16 pt-8 border-t border-white/10 text-sm text-blue-400 font-sans">
              © {new Date().getFullYear()} The Celestial Rose Palace. All Magic Reserved.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;