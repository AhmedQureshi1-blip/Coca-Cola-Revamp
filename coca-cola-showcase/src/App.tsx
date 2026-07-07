import React, { useState, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FlavourSelector from './components/FlavourSelector';
import PerfectServe from './components/PerfectServe';
import Timeline from './components/Timeline';
import Footer from './components/Footer';
import { FLAVOURS } from './data';
import { FlavourVariant } from './types';

export default function App() {
  const [activeFlavour, setActiveFlavour] = useState<FlavourVariant>(FLAVOURS[0]);
  const [currentTemp, setCurrentTemp] = useState<number>(20); // Default ambient temperature is 20 degrees
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(true); // Muted by default as per prompt
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true); // Autoplays loop on entrance
  const [activeSection, setActiveSection] = useState<string>('hero');

  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Smooth scroll handler to target section IDs
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  // Intersection Observer or scroll event listener to automatically update active nav links
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'flavours', 'perfect-serve', 'history'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const videoUrl = "https://res.cloudinary.com/grtfbzbt/video/upload/v1783429385/kling_20260707_VIDEO_Cinematic__5258_0_gqmqxr.mp4";

  return (
    <div className="min-h-screen bg-coke-black text-white font-sans selection:bg-coke-red selection:text-white overflow-x-hidden antialiased">
      {/* Dynamic Background Overlap matching the active variant color globally */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none transition-all duration-1000 z-0 bg-radial-gradient from-transparent via-coke-black to-transparent"
        style={{
          backgroundImage: `radial-gradient(circle at 100% 100%, ${activeFlavour.glowColor}, transparent)`
        }}
      />

      {/* Navigation Header */}
      <Navbar
        currentTemp={currentTemp}
        isVideoMuted={isVideoMuted}
        setIsVideoMuted={setIsVideoMuted}
        scrollToSection={scrollToSection}
        activeSection={activeSection}
      />

      {/* Main Single Page Sections */}
      <main className="relative z-10 w-full flex flex-col">
        
        {/* Section 1: Cinematic Video Hero Section */}
        <Hero
          videoUrl={videoUrl}
          isVideoMuted={isVideoMuted}
          setIsVideoMuted={setIsVideoMuted}
          isVideoPlaying={isVideoPlaying}
          setIsVideoPlaying={setIsVideoPlaying}
          videoRef={videoRef}
          scrollToSection={scrollToSection}
        />

        {/* Section 2: Interactive Flavour Customizer */}
        <FlavourSelector
          activeFlavour={activeFlavour}
          setActiveFlavour={setActiveFlavour}
        />

        {/* Section 3: The 3°C Perfect Serve Ritual */}
        <PerfectServe
          currentTemp={currentTemp}
          setCurrentTemp={setCurrentTemp}
        />

        {/* Section 4: Brand History Timeline */}
        <Timeline />

      </main>

      {/* Brand Footer */}
      <Footer />
    </div>
  );
}
