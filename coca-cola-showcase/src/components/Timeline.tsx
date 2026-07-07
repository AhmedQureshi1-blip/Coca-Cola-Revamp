import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MILESTONES } from '../data';
import { Milestone } from '../types';
import { Calendar, Compass, ArrowUpRight } from 'lucide-react';

export default function Timeline() {
  const [hoveredMilestone, setHoveredMilestone] = useState<string | null>(null);

  return (
    <section 
      id="history" 
      className="relative min-h-screen py-24 bg-white overflow-hidden flex flex-col justify-center"
    >
      {/* Decorative vertical gradient line behind the timeline */}
      <div className="absolute top-0 bottom-0 left-6 md:left-1/2 w-[2px] bg-gradient-to-b from-coke-red via-neutral-200 to-transparent z-0 transform -translate-x-[1px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left md:text-center md:mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.25em] text-coke-red uppercase font-semibold">
            Deep Heritage
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl italic text-neutral-900 mt-2 tracking-tight">
            The Timeline of Magic
          </h2>
          <p className="mt-4 text-sm md:text-base text-neutral-500 font-light leading-relaxed">
            From Pemberton's pharmacy kettle in 1886 to the zero sugar revolution and immersive modern digital realms, trace the milestones of the world's most recognizable icon.
          </p>
        </div>

        {/* Milestone Steps Container */}
        <div className="flex flex-col gap-12 md:gap-4 relative">
          {MILESTONES.map((milestone, idx) => {
            const isEven = idx % 2 === 0;
            const isHovered = hoveredMilestone === milestone.year;

            return (
              <div 
                key={milestone.year}
                className={`flex flex-col md:flex-row w-full items-start relative ${
                  isEven ? 'md:justify-start' : 'md:justify-end'
                }`}
                onMouseEnter={() => setHoveredMilestone(milestone.year)}
                onMouseLeave={() => setHoveredMilestone(null)}
                id={`timeline-item-${milestone.year}`}
              >
                {/* Physical Central Node Point (Pin) */}
                <div 
                  className={`absolute left-[5px] md:left-1/2 w-4 h-4 rounded-full border-2 transform -translate-x-1/2 z-20 transition-all duration-300 ${
                    isHovered 
                      ? 'bg-coke-red border-white scale-125 shadow-[0_0_15px_rgba(230,28,36,0.8)]' 
                      : 'bg-white border-coke-red'
                  }`}
                  style={{ top: '24px' }}
                />

                {/* Content Card Wrapper */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`w-full md:w-[45%] ml-10 md:ml-0 p-6 md:p-8 rounded-3xl bg-neutral-50/60 border border-neutral-200/60 hover:border-neutral-300 hover:bg-neutral-50/90 shadow-sm backdrop-blur-md transition-all duration-300 relative ${
                    isHovered ? 'shadow-[0_15px_30px_rgba(0,0,0,0.06)] scale-[1.01]' : ''
                  }`}
                >
                  {/* Decorative faint year background indicator */}
                  <div className="absolute right-6 top-4 text-5xl font-black font-serif italic text-neutral-900/5 pointer-events-none select-none">
                    {milestone.year}
                  </div>

                  {/* Year Tag */}
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-3.5 h-3.5 text-coke-red" />
                    <span className="text-sm font-mono font-bold text-coke-red">
                      {milestone.year}
                    </span>
                  </div>

                  {/* Milestone title */}
                  <h3 className="font-sans font-bold text-xl text-neutral-900 group-hover:text-coke-red transition-colors">
                    {milestone.title}
                  </h3>

                  {/* Milestone Description */}
                  <p className="mt-2 text-sm text-neutral-500 font-light leading-relaxed">
                    {milestone.description}
                  </p>

                  {/* Aesthetic visual arrow reveal on hover */}
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-mono text-neutral-400 group-hover:text-neutral-700 transition-colors">
                    <span>Archive Record</span>
                    <ArrowUpRight className={`w-3 h-3 transition-transform duration-300 ${isHovered ? 'translate-x-0.5 -translate-y-0.5 text-coke-red' : ''}`} />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
