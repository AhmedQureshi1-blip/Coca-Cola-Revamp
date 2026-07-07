import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Thermometer, Snowflake, Flame, RefreshCcw, Check, Sparkles, CupSoda } from 'lucide-react';

interface PerfectServeProps {
  currentTemp: number;
  setCurrentTemp: (temp: number) => void;
}

interface IceCube {
  id: number;
  x: number; // horizontal percentage
  rotation: number; // degrees
}

export default function PerfectServe({
  currentTemp,
  setCurrentTemp
}: PerfectServeProps) {
  const [glassType, setGlassType] = useState<'contour' | 'tumbler' | 'can'>('contour');
  const [iceCubes, setIceCubes] = useState<IceCube[]>([]);
  const [garnish, setGarnish] = useState<'none' | 'lime' | 'lemon' | 'cherry'>('none');
  const [isPouring, setIsPouring] = useState(false);
  const [pourProgress, setPourProgress] = useState(0);
  const [enjoyedCount, setEnjoyedCount] = useState(0);

  // Auto-chill toggle helper
  const handleAutoChill = () => {
    setCurrentTemp(3);
  };

  // Click to dispense an ice cube with dynamic bouncy physics
  const addIceCube = () => {
    if (iceCubes.length >= 8) return; // limit to prevent visual clutter
    const newCube: IceCube = {
      id: Date.now(),
      x: 15 + Math.random() * 70, // random position between 15% and 85%
      rotation: Math.random() * 360 - 180 // random tilt
    };
    setIceCubes([...iceCubes, newCube]);
  };

  // Perform the active pour simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPouring) {
      interval = setInterval(() => {
        setPourProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsPouring(false);
            return 100;
          }
          return prev + 4; // increment pouring speed
        });
      }, 80);
    }
    return () => clearInterval(interval);
  }, [isPouring]);

  const handlePour = () => {
    if (pourProgress > 0) return; // already poured
    setIsPouring(true);
  };

  const handleReset = () => {
    setIceCubes([]);
    setGarnish('none');
    setPourProgress(0);
    setIsPouring(false);
  };

  const handleDrink = () => {
    setEnjoyedCount((prev) => prev + 1);
    handleReset();
  };

  return (
    <section 
      id="perfect-serve" 
      className="relative min-h-screen py-24 bg-white border-y border-neutral-100 overflow-hidden flex flex-col justify-center"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        
        {/* Title */}
        <div className="max-w-2xl text-left mb-16">
          <span className="text-xs font-mono tracking-[0.25em] text-coke-red uppercase font-semibold">
            Sip Ritual
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl italic text-neutral-900 mt-2 tracking-tight">
            The Perfect Serve
          </h2>
          <p className="mt-4 text-sm md:text-base text-neutral-500 font-light leading-relaxed">
            The sensory experience of Coca-Cola is highly scientific. From chilling the container down to exactly 3°C, to selecting the ideal garnish, curate your perfect serve below and trigger the draft pour.
          </p>
        </div>

        {/* Serving Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Controls column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6 justify-between">
            
            {/* Step 1: Temperature Control Card */}
            <div className="p-6 md:p-8 rounded-3xl bg-neutral-50/60 border border-neutral-200/60 flex flex-col gap-6 shadow-sm" id="serve-step-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-600 font-mono text-xs">1</div>
                  <h3 className="font-sans font-semibold text-lg text-neutral-900">Chilling Calibration</h3>
                </div>
                {currentTemp === 3 ? (
                  <span className="flex items-center gap-1 text-xs font-mono text-sky-600 bg-sky-500/10 border border-sky-500/20 px-2.5 py-0.5 rounded-full">
                    <Snowflake className="w-3 h-3 animate-spin" style={{ animationDuration: '4s' }} />
                    Ideal (3°C)
                  </span>
                ) : (
                  <button 
                    onClick={handleAutoChill}
                    className="text-xs font-mono text-neutral-500 hover:text-sky-600 hover:underline transition-all"
                  >
                    Auto-Chill to 3°C
                  </button>
                )}
              </div>

              {/* Slider Controller */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between font-mono text-xs text-neutral-500">
                  <span>Room Temp (20°C)</span>
                  <span className={`font-bold ${currentTemp <= 4 ? 'text-sky-600 text-sm' : 'text-neutral-900'}`}>
                    Current: {currentTemp}°C
                  </span>
                  <span>Ice Frozen (0°C)</span>
                </div>
                
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={currentTemp}
                  onChange={(e) => setCurrentTemp(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-coke-red"
                  id="serve-temp-slider"
                />

                <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                  *Coca-Cola chemistry shows carbon dioxide bubbles release at their absolute finest rate and hold crisp fizziness longest between 3°C and 4°C.
                </p>
              </div>
            </div>

            {/* Step 2: Glassware Selection */}
            <div className="p-6 md:p-8 rounded-3xl bg-neutral-50/60 border border-neutral-200/60 flex flex-col gap-5 shadow-sm" id="serve-step-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-red-500/10 flex items-center justify-center text-red-600 font-mono text-xs">2</div>
                <h3 className="font-sans font-semibold text-lg text-neutral-900">Glassware Selection</h3>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'contour', label: 'Contour Glass', icon: '🍷' },
                  { id: 'tumbler', label: 'Classic Tumbler', icon: '🥃' },
                  { id: 'can', label: 'Chilled Can', icon: '🥫' }
                ].map((glass) => (
                  <button
                    key={glass.id}
                    onClick={() => {
                      setGlassType(glass.id as any);
                      handleReset();
                    }}
                    className={`p-4 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center gap-2 ${
                      glassType === glass.id
                        ? 'border-coke-red bg-white text-neutral-900 scale-[1.02] font-semibold shadow-[0_10px_25px_rgba(230,28,36,0.06)]'
                        : 'border-neutral-200 bg-white text-neutral-500 hover:text-neutral-800 hover:border-neutral-300'
                    }`}
                    id={`serve-glass-${glass.id}`}
                  >
                    <span className="text-2xl">{glass.icon}</span>
                    <span className="text-xs font-mono">{glass.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Garnish & Ice Controls */}
            <div className="p-6 md:p-8 rounded-3xl bg-neutral-50/60 border border-neutral-200/60 flex flex-col gap-6 shadow-sm" id="serve-step-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Dispense Ice Cubes */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-600 font-mono text-xs">3</div>
                    <h3 className="font-sans font-semibold text-sm text-neutral-900">Ice Dispenser</h3>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={addIceCube}
                      disabled={iceCubes.length >= 8 || pourProgress > 0}
                      className="flex-1 py-3 px-4 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-200 text-xs font-mono text-neutral-700 hover:text-neutral-900 transition-all duration-200 disabled:opacity-40 disabled:hover:bg-white flex items-center justify-center gap-2 shadow-sm"
                      id="serve-add-ice-btn"
                    >
                      <Snowflake className="w-4 h-4 text-sky-500 animate-pulse" />
                      <span>Add Ice ({iceCubes.length}/8)</span>
                    </button>
                  </div>
                  <span className="text-[10px] text-neutral-400 font-mono">Ice cubes stack physically inside your glass!</span>
                </div>

                {/* Choose Garnish */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-600 font-mono text-xs">4</div>
                    <h3 className="font-sans font-semibold text-sm text-neutral-900">Zesty Garnish</h3>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[
                      { id: 'none', label: 'None', emoji: '❌' },
                      { id: 'lime', label: 'Lime', emoji: '🍋‍🟩' },
                      { id: 'lemon', label: 'Lemon', emoji: '🍋' },
                      { id: 'cherry', label: 'Cherry', emoji: '🍒' }
                    ].map((g) => (
                      <button
                        key={g.id}
                        onClick={() => setGarnish(g.id as any)}
                        disabled={pourProgress > 0}
                        className={`py-2 px-1 rounded-xl border text-center transition-all duration-200 ${
                          garnish === g.id
                            ? 'border-yellow-500 bg-yellow-500/10 text-neutral-900 font-semibold'
                            : 'border-neutral-200 bg-white text-neutral-400 hover:text-neutral-700 disabled:opacity-40'
                        }`}
                        title={g.label}
                        id={`serve-garnish-${g.id}`}
                      >
                        <span className="text-lg block">{g.emoji}</span>
                        <span className="text-[9px] font-mono block mt-1">{g.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Interactive physics/visualization column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div 
              className="w-full h-full p-8 rounded-3xl bg-neutral-950 border border-neutral-800 flex flex-col items-center justify-between min-h-[480px] relative overflow-hidden shadow-xl"
              id="serve-visual-stage"
            >
              
              {/* Stage Water Droplets & Steam effect on chilled temperatures */}
              {currentTemp <= 6 && (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_10%,transparent_10%)] bg-[size:20px_20px] opacity-60 pointer-events-none animate-pulse" />
              )}

              {/* Top State Status */}
              <div className="w-full text-center z-10">
                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
                  Pouring Station
                </span>
                <h4 className="font-sans font-bold text-sm text-white mt-0.5">
                  {pourProgress === 0 ? 'Ready to pour' : isPouring ? 'Pouring draft...' : 'Serving complete!'}
                </h4>
              </div>

              {/* Glass Simulator container */}
              <div className="relative w-64 h-80 flex items-center justify-center my-6">
                
                {/* Visual Placeholder when glass is empty / not poured yet */}
                {pourProgress === 0 && (
                  <div className="flex flex-col items-center justify-center gap-3 text-center p-6 border border-dashed border-white/10 rounded-3xl bg-white/2 max-w-xs z-10 animate-fade-in">
                    <Sparkles className="w-8 h-8 text-coke-red animate-pulse" />
                    <p className="text-xs text-white/60 leading-relaxed font-sans font-light">
                      Customize your temperature, glassware, ice, and garnish, then click below to pour!
                    </p>
                  </div>
                )}

                {/* Physical Garnish Overlay on Glass */}
                <AnimatePresence>
                  {pourProgress > 0 && garnish !== 'none' && (
                    <motion.div
                      initial={{ opacity: 0, y: -20, rotate: -20 }}
                      animate={{ opacity: 1, y: 0, rotate: 12 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="absolute top-12 right-14 z-30 text-4xl pointer-events-none drop-shadow-md select-none"
                    >
                      {garnish === 'lime' ? '🍋‍🟩' : garnish === 'lemon' ? '🍋' : '🍒'}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Glass Container */}
                {pourProgress > 0 && (
                  <div className="relative w-40 h-64 flex flex-col justify-end items-center">
                    
                    {/* Glass Outer Wall Outline */}
                    <div className={`absolute inset-x-0 bottom-0 border-b-4 border-white/20 z-20 ${
                      glassType === 'contour' 
                        ? 'h-56 border-x-2 rounded-b-[2rem] rounded-t-[1.5rem] bg-gradient-to-b from-white/5 to-white/2'
                        : glassType === 'tumbler'
                        ? 'h-48 border-x-2 rounded-b-md bg-white/5'
                        : 'h-52 border-x-2 rounded-t-[1rem] rounded-b-[1rem] bg-white/5'
                    }`} />

                    {/* Falling Stream Overlay when pouring */}
                    {isPouring && (
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: '100%' }}
                        className="absolute top-4 w-3 bg-gradient-to-r from-amber-900 via-yellow-700 to-amber-900 z-10"
                      />
                    )}

                    {/* Liquid inside glass rising dynamically */}
                    {pourProgress > 0 && (
                      <motion.div
                        style={{ height: `${pourProgress * 0.75}%` }}
                        className="absolute bottom-1 inset-x-1 bg-gradient-to-t from-coke-black via-red-950 to-amber-950 rounded-b-[1.8rem] z-0 flex flex-col justify-between overflow-hidden"
                      >
                        {/* Active carbonation fizz/bubbles effect on poured drink */}
                        <div className="absolute inset-x-0 top-0 h-4 bg-yellow-600/30 border-t border-amber-500 flex justify-around select-none">
                          <span className="w-1 h-1 bg-amber-400 rounded-full animate-ping" />
                          <span className="w-1 h-1.5 bg-yellow-300 rounded-full animate-bounce" />
                          <span className="w-1.5 h-1 bg-amber-500 rounded-full animate-ping" />
                        </div>

                        {/* Rising gas particles inside coke */}
                        <div className="absolute inset-0 opacity-40 select-none">
                          <span className="absolute bottom-2 left-6 w-1 h-1 bg-yellow-400 rounded-full animate-bounce" style={{ animationDuration: '1.5s' }} />
                          <span className="absolute bottom-10 left-12 w-1.5 h-1.5 bg-amber-300 rounded-full animate-bounce" style={{ animationDuration: '2s' }} />
                          <span className="absolute bottom-5 right-8 w-1 h-1 bg-yellow-200 rounded-full animate-bounce" style={{ animationDuration: '1.2s' }} />
                        </div>
                      </motion.div>
                    )}

                    {/* Ice cubes stacked inside */}
                    <div className="absolute inset-x-2 bottom-2 h-44 z-10 overflow-hidden pointer-events-none select-none">
                      <AnimatePresence>
                        {iceCubes.map((cube, idx) => (
                          <motion.div
                            key={cube.id}
                            initial={{ y: -200, opacity: 0, rotate: cube.rotation }}
                            animate={{ 
                              y: 130 - (idx * 22), // stack cubes vertically
                              opacity: 1, 
                              rotate: cube.rotation 
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ type: 'spring', damping: 12, stiffness: 200 }}
                            className="absolute w-8 h-8 bg-sky-200/40 border border-sky-100/40 rounded-lg shadow-sm backdrop-blur-[2px] flex items-center justify-center text-[10px]"
                            style={{ left: `${cube.x}%` }}
                          >
                            ❄️
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>

                  </div>
                )}

              </div>

              {/* Action State Buttons */}
              <div className="w-full flex gap-3 z-10 mt-2">
                {pourProgress === 0 ? (
                  <button
                    onClick={handlePour}
                    disabled={currentTemp > 6}
                    className={`flex-1 py-4.5 rounded-2xl font-bold transition-all duration-300 shadow-md ${
                      currentTemp <= 6
                        ? 'bg-coke-red hover:bg-coke-dark text-white hover:scale-105 active:scale-95 glow-button cursor-pointer'
                        : 'bg-white/5 text-white/30 border border-white/5 cursor-not-allowed'
                    }`}
                    id="serve-pour-btn"
                  >
                    {currentTemp > 6 ? 'Calibrate temperature first' : 'Pour Draft Coca-Cola'}
                  </button>
                ) : pourProgress < 100 ? (
                  <button
                    disabled
                    className="flex-1 py-4.5 rounded-2xl bg-amber-900/30 border border-amber-500/20 text-amber-400 font-mono text-sm cursor-wait animate-pulse text-center"
                    id="serve-pouring-status"
                  >
                    Pouring: {pourProgress}%
                  </button>
                ) : (
                  <div className="flex w-full gap-2" id="serve-complete-actions">
                    <button
                      onClick={handleDrink}
                      className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-bold text-sm tracking-wide transition-all duration-200 hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-1.5"
                      id="serve-enjoy-btn"
                    >
                      <CupSoda className="w-4 h-4" />
                      <span>Enjoy Sip &amp; Clean</span>
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all duration-200"
                      title="Reset Stage"
                      id="serve-reset-btn"
                    >
                      <RefreshCcw className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Counter / Reward */}
              {enjoyedCount > 0 && (
                <div className="absolute top-2 right-4 flex items-center gap-1 text-[10px] font-mono text-yellow-400">
                  <Sparkles className="w-3 h-3 text-yellow-400 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Sips Celebrated: {enjoyedCount}</span>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
