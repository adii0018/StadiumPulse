import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Preloader } from '../components/Landing/Preloader';
import { HeroSection } from '../components/Landing/HeroSection';
import { AgentArchitectureSection } from '../components/Landing/AgentArchitectureSection';
import { SimulationPlayground } from '../components/Landing/SimulationPlayground';
import { BentoGridSection } from '../components/Landing/BentoGridSection';
import { FixturesSection } from '../components/Landing/FixturesSection';
import { HostCitiesSection } from '../components/Landing/HostCitiesSection';
import { TeamsSection } from '../components/Landing/TeamsSection';
import { StatsSection } from '../components/Landing/StatsSection';
import { Footer } from '../components/Landing/Footer';

export default function LandingPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial preloader duration
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  // Ensure window scroll is enabled after loading, in case preloader locked it
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [loading]);

  return (
    <div className="bg-concourse text-floodlight min-h-screen font-body selection:bg-pitch/30 selection:text-white">
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" />}
      </AnimatePresence>

      <main className="w-full relative overflow-hidden">
        {/* 1. Kinetic Hero with Live Interactive Stadium HUD */}
        <HeroSection />

        {/* 2. Autonomous Multi-Agent Swarm Showcase */}
        <AgentArchitectureSection />

        {/* 3. Interactive Crowd Simulator Playground */}
        <SimulationPlayground />

        {/* 4. Bento Grid Innovations & 3D Holographic Pass */}
        <BentoGridSection />

        {/* 5. Tournament Match Fixtures Hub */}
        <FixturesSection />

        {/* 6. Host Cities & Venues Showcase */}
        <HostCitiesSection />

        {/* 7. Tournament Contenders 3D Cards */}
        <TeamsSection />

        {/* 8. Scale By The Numbers */}
        <StatsSection />

        {/* 9. Platform Footer */}
        <Footer />
      </main>
    </div>
  );
}
