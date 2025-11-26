import React, { useState } from 'react';
import { generateRoyalText } from '../services/geminiService';
import { ScribeMode, ScribeRequest } from '../types';
import { Loader2, Feather, Sparkles, Scroll } from 'lucide-react';

export const RoyalScribe: React.FC = () => {
  const [mode, setMode] = useState<ScribeMode>(ScribeMode.VOWS);
  const [names, setNames] = useState('');
  const [tone, setTone] = useState('Romantic and Whimsical');
  const [details, setDetails] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleScribeRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const request: ScribeRequest = { mode, names, tone, details };
    const result = await generateRoyalText(request);
    
    setOutput(result);
    setIsLoading(false);
  };

  return (
    <section id="scribe" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-royal-pink/20 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 text-royal-pink/40 animate-pulse">
        <Sparkles size={48} />
      </div>
      <div className="absolute bottom-10 right-10 text-royal-pink/40 animate-pulse delay-700">
        <Sparkles size={64} />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display text-midnight-blue mb-4">
            The Royal Scribe
          </h2>
          <p className="text-lg font-serif text-slate-600 italic max-w-2xl mx-auto">
            "Let our magical quill compose the perfect words for your fairytale moment. 
            Whether it be sacred vows, a grand proclamation, or a tale of love."
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Input Panel */}
          <div className="glass-panel p-8 rounded-2xl shadow-xl border border-white">
            <form onSubmit={handleScribeRequest} className="space-y-6">
              
              <div>
                <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                  What shall I write?
                </label>
                <div className="flex space-x-2 bg-white p-1 rounded-lg border border-slate-200">
                  {Object.values(ScribeMode).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`flex-1 py-2 text-xs md:text-sm font-bold rounded-md transition-colors ${
                        mode === m 
                          ? 'bg-deep-rose text-white shadow-md' 
                          : 'text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Names of the Subjects
                </label>
                <input
                  type="text"
                  required
                  value={names}
                  onChange={(e) => setNames(e.target.value)}
                  placeholder="e.g. Prince Arthur and Lady Guinevere"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-deep-rose focus:border-transparent outline-none bg-white/50"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Desired Tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-deep-rose focus:border-transparent outline-none bg-white/50"
                >
                  <option>Romantic and Whimsical</option>
                  <option>Grand and Formal</option>
                  <option>Humorous and Lighthearted</option>
                  <option>Mystical and Poetic</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Key Memories or Details
                </label>
                <textarea
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={4}
                  placeholder="Tell us about the starry night you met, or the promise of the eternal rose..."
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-deep-rose focus:border-transparent outline-none bg-white/50 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-deep-rose to-purple-600 text-white font-display font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" /> Ink is drying...
                  </>
                ) : (
                  <>
                    <Feather className="w-5 h-5" /> Inscribe My Destiny
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Output Panel - Parchment Style */}
          <div className="relative min-h-[500px] flex items-center justify-center p-8 bg-[#fdf6e3] rounded-sm shadow-2xl rotate-1 md:rotate-2 border-t-8 border-b-8 border-double border-gold-accent">
            {/* Parchment texture overlay effect */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')]"></div>
            
            <div className="relative z-10 w-full h-full flex flex-col items-center">
              <Scroll className="w-12 h-12 text-gold-accent mb-6 opacity-80" />
              
              {output ? (
                <div className="prose prose-p:font-serif prose-headings:font-display text-slate-800 w-full text-center">
                   <h3 className="text-2xl text-deep-rose mb-6 border-b border-deep-rose/30 pb-4 inline-block">
                     The Royal Decree
                   </h3>
                   <div className="whitespace-pre-wrap text-lg leading-relaxed">
                     {output}
                   </div>
                </div>
              ) : (
                <div className="text-center text-slate-400 italic font-serif">
                  <p className="mb-4">The parchment lies blank...</p>
                  <p>Await the scribe's magic.</p>
                </div>
              )}

              <div className="mt-auto pt-8 flex items-center gap-2 text-gold-accent/60">
                <span className="h-px w-12 bg-current"></span>
                <span className="font-display text-xs tracking-[0.2em]">CELESTIAL ROSE</span>
                <span className="h-px w-12 bg-current"></span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};