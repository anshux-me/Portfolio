import { useCallback, useEffect, useRef, useState } from 'react';
import InkWashHeroBackground from './components/InkWashHeroBackground';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Library from './components/Library';
import ContactSection from './components/ContactSection';
import BottomPillNavbar from './components/BottomPillNavbar';
import FogOverlay from './components/FogOverlay';
import FloatingScrollbar from './components/FloatingScrollbar';
import { useAwayTitle } from './hooks/useAwayTitle';

export default function App() {
  useAwayTitle('Anshu Kumar — Developer', 'Come back soon 👋');
  const [fogVisible, setFogVisible] = useState(false);
  const fogTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (fogTimerRef.current) clearTimeout(fogTimerRef.current);
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    setFogVisible(true);
    if (fogTimerRef.current) clearTimeout(fogTimerRef.current);

    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 140);

    fogTimerRef.current = setTimeout(() => {
      setFogVisible(false);
    }, 650);
  }, []);

  return (
    <div className="relative min-h-screen bg-washi-paper text-[#151916]">
      <InkWashHeroBackground />
      <FogOverlay visible={fogVisible} />

      <div className="relative z-10">
        <Hero />

        <main className="max-w-4xl mx-auto px-6 sm:px-10 space-y-28 sm:space-y-36 pb-40">
          <About />
          <Projects />
          <Library />
          <ContactSection />
        </main>
      </div>

      <BottomPillNavbar onNavigate={handleNavigate} />
      <FloatingScrollbar />
    </div>
  );
}
