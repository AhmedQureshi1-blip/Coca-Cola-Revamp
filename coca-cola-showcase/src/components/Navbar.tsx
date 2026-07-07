import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Thermometer, Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentTemp: number;
  isVideoMuted: boolean;
  setIsVideoMuted: (muted: boolean) => void;
  scrollToSection: (id: string) => void;
  activeSection: string;
}

export default function Navbar({
  currentTemp,
  isVideoMuted,
  setIsVideoMuted,
  scrollToSection,
  activeSection
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'The Sensation' },
    { id: 'flavours', label: 'Choose Variant' },
    { id: 'perfect-serve', label: 'Perfect Serve' },
    { id: 'history', label: 'Our Story' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-coke-black/60 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Emblem */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-brand"
        >
          <div className="w-10 h-10 rounded-full bg-coke-red flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
            <span className="font-serif font-bold text-white text-xl italic tracking-tighter">C</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-2xl text-white italic tracking-tighter group-hover:text-coke-red transition-colors duration-300 leading-none">
              Coca-Cola
            </span>
            <span className="text-[9px] font-mono tracking-[0.2em] text-white/40 uppercase leading-none mt-1">
              Real Magic
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="relative py-2 text-sm font-medium transition-colors duration-300 text-white/70 hover:text-white"
              id={`nav-link-${item.id}`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-coke-red rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Action Widgets */}
        <div className="hidden md:flex items-center gap-4">
          {/* Share Refreshment */}
          <button
            onClick={() => scrollToSection('flavours')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-coke-red text-white font-medium text-sm hover:bg-coke-dark hover:scale-105 active:scale-95 transition-all duration-300 shadow-md"
            id="nav-action-cta"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open Happiness</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full bg-white/5 text-white/80"
            id="nav-menu-toggle"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-white/5 bg-coke-black/95 backdrop-blur-lg overflow-hidden"
            id="nav-mobile-drawer"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setIsOpen(false);
                  }}
                  className={`text-left py-2 font-medium text-base transition-colors duration-200 ${
                    activeSection === item.id ? 'text-coke-red' : 'text-white/70'
                  }`}
                  id={`nav-link-mobile-${item.id}`}
                >
                  {item.label}
                </button>
              ))}

              <div className="h-px bg-white/10 my-2" />

              <button
                onClick={() => {
                  scrollToSection('perfect-serve');
                  setIsOpen(false);
                }}
                className="w-full py-3 rounded-xl bg-coke-red text-white text-center font-medium shadow-lg hover:bg-coke-dark transition-colors duration-200"
                id="nav-mobile-cta"
              >
                Start Serving Ritual
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
