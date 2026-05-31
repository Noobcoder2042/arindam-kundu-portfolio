import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import Components
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import BackgroundEffects from './components/BackgroundEffects';
import ParallaxLayer from './components/ParallaxLayer';
import CinematicLoader from './components/CinematicLoader';

// Import Sections
import Hero from './sections/Hero';
import PhotoToss from './sections/PhotoToss';
import Portfolio from './sections/Portfolio';
import FeaturedProjects from './sections/FeaturedProjects';
import About from './sections/About';
import Testimonials from './sections/Testimonials';
import Booking from './sections/Booking';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introActive, setIntroActive] = useState(true);

  useEffect(() => {
    // Delay Lenis & Scroll Trigger setup until preloader is complete
    if (introActive) return;

    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync GSAP ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update);
    
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // 2. Simple GSAP Reveal Animations for premium landing experience
    gsap.fromTo(
      '.film-grain',
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: 'power2.inOut' }
    );

    return () => {
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, [introActive]);

  return (
    <>
      {/* Dynamic luxury background elements */}
      <BackgroundEffects />
      
      {/* Ultra smooth dynamic custom cursor */}
      <CustomCursor />

      {/* Main Content Layout (Rendered in background to prevent black flicker on loader reveal) */}
      <Navbar />
      
      {/* Quad-Layer Parallax Scrolling Wrappers */}
      <ParallaxLayer>
        <Hero />
        <PhotoToss />
        <Portfolio />
        <FeaturedProjects />
        <About />
        <Testimonials />
        <Booking />
      </ParallaxLayer>

      {/* Cinematic preloader overlay rendered on top */}
      {introActive && (
        <CinematicLoader onComplete={() => setIntroActive(false)} />
      )}
    </>
  );
}
