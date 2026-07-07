import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, CheckCircle2, ArrowRight, Github, Heart } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer className="bg-white border-t border-neutral-100 relative overflow-hidden py-16">
      
      {/* Soft Glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-coke-red/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        
        {/* Col 1: Brand Info (5 cols) */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-coke-red flex items-center justify-center font-serif italic text-white font-bold text-lg">C</div>
            <span className="font-serif font-bold text-xl text-neutral-900 italic tracking-tighter">Coca-Cola</span>
          </div>
          
          <p className="text-xs md:text-sm text-neutral-500 font-light leading-relaxed max-w-sm">
            © 2026 The Coca-Cola Company. Created for cinematic, interactive presentation purposes. "Coca-Cola", the Contour Bottle design, and the Dynamic Ribbon device are registered trademarks of The Coca-Cola Company.
          </p>

          <p className="text-[10px] font-mono text-neutral-400 flex items-center gap-1 mt-2">
            <span>Crafted with passion using React, Vite, and Tailwind</span>
            <Heart className="w-3 h-3 text-coke-red animate-pulse" />
          </p>
        </div>

        {/* Col 2: Navigation Links (3 cols) */}
        <div className="md:col-span-3 flex flex-col gap-3">
          <h4 className="text-xs font-mono uppercase text-neutral-400 tracking-widest font-semibold">Navigation</h4>
          <ul className="flex flex-col gap-2 text-xs text-neutral-500 font-light">
            <li>
              <a href="#hero" className="hover:text-coke-red transition-colors">The Sensation</a>
            </li>
            <li>
              <a href="#flavours" className="hover:text-coke-red transition-colors">Choose Variant</a>
            </li>
            <li>
              <a href="#perfect-serve" className="hover:text-coke-red transition-colors">Perfect Serve Ritual</a>
            </li>
            <li>
              <a href="#history" className="hover:text-coke-red transition-colors">Our Heritage History</a>
            </li>
          </ul>
        </div>

        {/* Col 3: Interactive Newsletter (4 cols) */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <h4 className="text-xs font-mono uppercase text-neutral-400 tracking-widest font-semibold">Coke Studio Updates</h4>
          <p className="text-xs text-neutral-500 font-light">
            Subscribe to receive seasonal refreshment recipes, brand trivia, and release dates.
          </p>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit} 
                className="flex gap-2 relative"
                id="footer-email-form"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2.5 text-xs bg-neutral-50 border border-neutral-200 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-coke-red transition-all"
                  id="footer-email-input"
                />
                <button
                  type="submit"
                  className="px-4 rounded-xl bg-coke-red hover:bg-coke-dark text-white text-xs font-medium flex items-center justify-center transition-colors"
                  id="footer-email-submit"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 bg-coke-red/10 border border-coke-red/20 rounded-xl text-coke-red text-xs font-semibold flex items-center gap-2"
                id="footer-thanks-banner"
              >
                <CheckCircle2 className="w-4 h-4 text-coke-red" />
                <span>Welcome to Coke Studio! Check your inbox soon.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </footer>
  );
}
