import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { LanguageProvider } from './context/LanguageContext';
import { registerLenis } from './utils/smoothScroll';
import { Navbar } from './components/Navbar';
import { HeroParallax } from './components/HeroParallax';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ClientsMarquee } from './components/ClientsMarquee';
import { TimelineSection } from './components/TimelineSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { AwardsSection } from './components/AwardsSection';
import { ContactFooter } from './components/ContactFooter';

function PortfolioShell() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      registerLenis(null);
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    registerLenis(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A2433]">
      <Navbar />
      <main>
        <HeroParallax />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <ClientsMarquee />
        <TimelineSection />
        <EducationSection />
        <SkillsSection />
        <AwardsSection />
      </main>
      <ContactFooter />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
