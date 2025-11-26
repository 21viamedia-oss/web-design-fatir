import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1520094776100-344c208c1056?q=80&w=2940&auto=format&fit=crop" 
          alt="Pink Fairytale Castle" 
          className="w-full h-full object-cover"
        />
        {/* Gradients to match the pink/blue theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-transparent to-royal-pink/90 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        {/* Additional floral hint overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-deep-rose/20 to-transparent mix-blend-soft-light"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-12">
        <div className="mb-6 animate-fade-in-down">
           <span className="inline-block py-1 px-4 rounded-full bg-white/30 backdrop-blur-md border border-white/50 text-white font-serif tracking-widest text-xs md:text-sm uppercase mb-4 shadow-lg">
             Est. Once Upon a Time
           </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 drop-shadow-lg leading-tight">
          The Celestial <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-royal-pink via-white to-royal-pink drop-shadow-md filter">
            Rose Palace
          </span>
        </h1>
        
        <p className="text-lg md:text-2xl text-white font-serif mb-10 max-w-2xl mx-auto drop-shadow-md text-shadow-lg">
          Where dreams ascend the grand staircase and every moment is crowned in eternal bloom.
        </p>

        <button 
          onClick={onExplore}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-deep-rose/80 font-display rounded-full hover:bg-deep-rose hover:scale-105 focus:outline-none ring-offset-2 focus:ring-2 ring-deep-rose shadow-xl backdrop-blur-sm"
        >
          <span>Enter the Kingdom</span>
          <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>

      {/* Decorative floral bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#fdf2f8] to-transparent z-10"></div>
    </section>
  );
};