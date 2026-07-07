import React from 'react';
import { motion } from 'motion/react';
import { FLAVOURS } from '../data';
import { FlavourVariant } from '../types';
import { Info, Sparkles } from 'lucide-react';

interface FlavourSelectorProps {
  activeFlavour: FlavourVariant;
  setActiveFlavour: (flavour: FlavourVariant) => void;
}

export default function FlavourSelector({
  activeFlavour,
  setActiveFlavour
}: FlavourSelectorProps) {
  return (
    <section 
      id="flavours" 
      className="relative min-h-screen py-24 bg-white overflow-hidden flex flex-col justify-center"
    >
      {/* Dynamic Background Soft Ambient Glow */}
      <div 
        className="absolute inset-0 w-full h-full opacity-10 transition-all duration-1000 blur-[130px] pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${activeFlavour.glowColor} 0%, transparent 60%)`
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        
        {/* Header Block */}
        <div className="text-center mx-auto max-w-2xl mb-16">
          <span className="text-xs font-mono tracking-[0.25em] text-coke-red uppercase font-semibold">
            The Varieties
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl italic text-neutral-900 mt-2 tracking-tight">
            Choose Your Flavour
          </h2>
          <p className="mt-4 text-sm md:text-base text-neutral-500 font-light leading-relaxed">
            Every blend is crafted to deliver perfect sensory satisfaction. Select your preferred taste from the options below.
          </p>
        </div>

        {/* Flavour Buttons Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-12">
          {FLAVOURS.map((flavour) => {
            const isActive = flavour.id === activeFlavour.id;
            return (
              <button
                key={flavour.id}
                onClick={() => setActiveFlavour(flavour)}
                className={`relative px-4 py-5 rounded-2xl border text-center transition-all duration-300 ${
                  isActive
                    ? 'border-coke-red bg-neutral-50 shadow-[0_10px_25px_rgba(230,28,36,0.08)] text-neutral-900 scale-[1.03] font-semibold'
                    : 'border-neutral-200 bg-neutral-50/50 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-500 hover:text-neutral-800'
                }`}
                id={`flavour-btn-${flavour.id}`}
              >
                <div className="font-sans text-sm md:text-base tracking-wide">
                  {flavour.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Detail Card */}
        <motion.div
          key={activeFlavour.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 md:p-10 rounded-3xl bg-neutral-50/60 border border-neutral-100 shadow-sm backdrop-blur-md flex flex-col gap-8"
          id="flavour-info-panel"
        >
          {/* Title & Description */}
          <div>
            <div className="flex items-center gap-2 text-coke-red mb-2">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Active Selection</span>
            </div>
            <h3 className="font-serif font-black text-3xl md:text-4xl italic text-neutral-950 leading-tight">
              Coca-Cola <span className={activeFlavour.id === 'zero' ? 'text-neutral-800' : activeFlavour.textColor}>{activeFlavour.name}</span>
            </h3>
            <p className="mt-2 text-base md:text-lg font-medium text-neutral-800 font-sans italic tracking-wide">
              "{activeFlavour.tagline}"
            </p>
            <p className="mt-4 text-sm md:text-base text-neutral-600 font-light leading-relaxed">
              {activeFlavour.description}
            </p>
          </div>

          {/* Nutrition Stats Visualizer */}
          <div className="border-t border-neutral-200/60 pt-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-4 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-coke-red" />
              <span>Nutrition Information (Per 12 fl oz serving)</span>
            </h4>
            <div className="grid grid-cols-3 gap-4">
              {/* Calories */}
              <div className="bg-white border border-neutral-100 rounded-2xl p-4 flex flex-col shadow-sm">
                <span className="text-[10px] font-mono uppercase text-neutral-400">Calories</span>
                <span className="text-xl font-bold text-neutral-900 mt-1">{activeFlavour.nutrition.calories}</span>
                <div className="mt-3 w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-coke-red rounded-full transition-all duration-1000"
                    style={{ width: activeFlavour.id === 'original' || activeFlavour.id === 'cherry' || activeFlavour.id === 'vanilla' ? '70%' : '2%' }}
                  />
                </div>
              </div>

              {/* Sugars */}
              <div className="bg-white border border-neutral-100 rounded-2xl p-4 flex flex-col shadow-sm">
                <span className="text-[10px] font-mono uppercase text-neutral-400">Sugars</span>
                <span className="text-xl font-bold text-neutral-900 mt-1">{activeFlavour.nutrition.sugar}</span>
                <div className="mt-3 w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-coke-red rounded-full transition-all duration-1000"
                    style={{ width: activeFlavour.id === 'original' || activeFlavour.id === 'cherry' || activeFlavour.id === 'vanilla' ? '85%' : '0%' }}
                  />
                </div>
              </div>

              {/* Sodium */}
              <div className="bg-white border border-neutral-100 rounded-2xl p-4 flex flex-col shadow-sm">
                <span className="text-[10px] font-mono uppercase text-neutral-400">Sodium</span>
                <span className="text-xl font-bold text-neutral-900 mt-1">{activeFlavour.nutrition.sodium}</span>
                <div className="mt-3 w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-coke-red rounded-full transition-all duration-1000"
                    style={{ width: '35%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Heritage Trivia Block integrated cleanly inside the card */}
          <div className="border-t border-neutral-200/60 pt-6">
            <div className="flex gap-4 items-start bg-white p-5 rounded-2xl border border-neutral-100 shadow-sm">
              <span className="text-xl">💡</span>
              <div>
                <h4 className="text-xs font-mono uppercase text-neutral-400 tracking-wider">Heritage Trivia</h4>
                <p className="mt-1 text-sm text-neutral-600 font-light leading-relaxed">
                  {activeFlavour.funFact}
                </p>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
