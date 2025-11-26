import React from 'react';
import { GalleryImage } from '../types';

const galleryImages: GalleryImage[] = [
  { url: "https://images.unsplash.com/photo-1628795908323-52467b7e67f0?q=80&w=2835&auto=format&fit=crop", title: "The Rose Turret" },
  { url: "https://images.unsplash.com/photo-1490750967868-58cb7506aed6?q=80&w=2787&auto=format&fit=crop", title: "Royal Gardens" },
  { url: "https://images.unsplash.com/photo-1543373014-cfe4f4bc1cdf?q=80&w=2848&auto=format&fit=crop", title: "Grand Ballroom" },
  { url: "https://images.unsplash.com/photo-1563200971-85593859d042?q=80&w=2787&auto=format&fit=crop", title: "The Crystal Stairs" },
  { url: "https://images.unsplash.com/photo-1525095368661-344421b93f2f?q=80&w=2940&auto=format&fit=crop", title: "Royal Delicacies" },
  { url: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2938&auto=format&fit=crop", title: "Eternal Blooms" },
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-[#fdf2f8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display text-midnight-blue mb-4">
            Glimpses of Magic
          </h2>
          <div className="w-24 h-1 bg-deep-rose mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Custom Grid Layout using Tailwind Grid spanning */}
          {galleryImages.map((img, idx) => (
            <div 
              key={idx} 
              className={`group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer ${
                idx === 0 || idx === 3 ? 'md:row-span-2' : 'md:row-span-1'
              }`}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <h3 className="text-white font-display text-xl">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <p className="text-slate-600 font-serif italic">
                "Every corner holds a secret, every view a memory."
            </p>
        </div>
      </div>
    </section>
  );
};