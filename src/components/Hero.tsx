import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Eye, EyeOff, ChevronDown, Sparkles } from 'lucide-react';

interface HeroProps {
  videoUrl: string;
  isVideoMuted: boolean;
  setIsVideoMuted: (muted: boolean) => void;
  isVideoPlaying: boolean;
  setIsVideoPlaying: (playing: boolean) => void;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  scrollToSection: (id: string) => void;
}

export default function Hero({
  videoUrl,
  isVideoMuted,
  setIsVideoMuted,
  isVideoPlaying,
  setIsVideoPlaying,
  videoRef,
  scrollToSection
}: HeroProps) {
  const [isCinematic, setIsCinematic] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Synchronize video mute/play properties
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isVideoMuted;
    }
  }, [isVideoMuted]);

  useEffect(() => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.play().catch((err) => console.log('Autoplay blocked:', err));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isVideoPlaying]);

  const togglePlay = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  return (
    <section 
      id="hero" 
      className="relative w-full h-screen overflow-hidden bg-coke-black flex items-center justify-center select-none"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          loop
          muted={isVideoMuted}
          playsInline
          className="w-full h-full object-cover scale-[1.01] transition-opacity duration-1000 bg-black"
          onCanPlayThrough={() => setIsLoaded(true)}
          style={{ opacity: isLoaded ? 0.9 : 0.3 }}
          id="hero-bg-video"
        />
        {/* Soft custom ambient red tint and vignette overlay to smooth the video integration */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-coke-black/30 to-coke-black/90 mix-blend-multiply pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-coke-black via-coke-black/25 to-coke-black/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-coke-black/80 via-transparent to-coke-black/30 pointer-events-none hidden md:block" />
      </div>

      {/* Main Interactive Copy Overlay */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex flex-col justify-end pb-10">
        
        {/* Only keep a highly clean, elegant scroll prompt at the bottom */}
        <div className="w-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            onClick={() => scrollToSection('flavours')}
            className="flex flex-col items-center gap-2 text-white/50 hover:text-white cursor-pointer font-mono text-[10px] uppercase tracking-[0.25em] transition-colors duration-300"
            id="hero-scroll-prompt"
          >
            <span>Scroll to Enter</span>
            <ChevronDown className="w-5 h-5 animate-bounce text-coke-red" />
          </motion.div>
        </div>

      </div>

      {/* Static grid pattern for high-fidelity cinematic feeling */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_90%)] pointer-events-none" />
    </section>
  );
}
