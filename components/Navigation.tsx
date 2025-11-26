import React, { useState, useEffect } from 'react';
import { NavItem } from '../types';

interface NavigationProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const navItems: NavItem[] = [
  { label: 'The Palace', id: 'hero' },
  { label: 'The Royal Scribe', id: 'scribe' },
  { label: 'Grand Gallery', id: 'gallery' },
  { label: 'Book Your Ball', id: 'contact' },
];

export const Navigation: React.FC<NavigationProps> = ({ activeSection, scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
          <span className="text-2xl font-display font-bold text-deep-rose">
            ✦ Celestial Rose
          </span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`font-serif text-sm tracking-widest uppercase transition-colors duration-300 ${
                activeSection === item.id 
                  ? 'text-deep-rose border-b-2 border-deep-rose' 
                  : 'text-slate-600 hover:text-deep-rose'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Icon (Placeholder functionality) */}
        <div className="md:hidden text-slate-600">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>
      </div>
    </nav>
  );
};