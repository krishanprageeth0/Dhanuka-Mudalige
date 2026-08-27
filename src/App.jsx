import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Founder from './components/Founder';
import ITNMilestone from './components/ITNMilestone';
import Heritage from './components/Heritage';
import Education from './components/Education';
import Gallery from './components/Gallery';
import ContactFooter from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentChapter, setCurrentChapter] = useState(1);

  useEffect(() => {
    if (isLoading) return;

    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Cinematic inertial easing
      smoothWheel: true,
      wheelMultiplier: 1.05,
    });

    // Synchronize Lenis scroll with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickHandler = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickHandler);
    gsap.ticker.lagSmoothing(0);

    // Global intercept for all hash anchor links to scroll smoothly using Lenis
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a');
      if (target) {
        const href = target.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const targetEl = document.querySelector(href);
          if (targetEl) {
            lenis.scrollTo(targetEl, { offset: 0, duration: 1.4 });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    window.lenis = lenis;

    // Scroll progress bar animation (runs along the very top of the screen)
    const progressTween = gsap.to('.scroll-progress-bar', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true
      }
    });

    // ScrollTrigger to track current active chapter
    const chapters = [
      { id: '#intro', num: 1 },
      { id: '#auta-brands', num: 2 },
      { id: '#milestone-2021', num: 3 },
      { id: '#rooted-heritage', num: 4 },
      { id: '#education', num: 5 },
      { id: '#selected-frames', num: 6 },
      { id: '#contact', num: 7 }
    ];

    const triggers = chapters.map((ch) => {
      return ScrollTrigger.create({
        trigger: ch.id,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (self) => {
          if (self.isActive) {
            setCurrentChapter(ch.num);
          }
        }
      });
    });

    // Handle case where user is at the very top (Hero)
    const topTrigger = ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom 50%',
      onToggle: (self) => {
        if (self.isActive) {
          setCurrentChapter(1);
        }
      }
    });

    return () => {
      triggers.forEach(t => t.kill());
      topTrigger.kill();
      progressTween.kill();
      gsap.ticker.remove(tickHandler);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
      delete window.lenis;
    };
  }, [isLoading]);

  // Label for floating chapter counter
  const chapterNames = [
    "INTRO",
    "FOUNDER",
    "2021 MOMENT",
    "HERITAGE",
    "EDUCATION",
    "FRAMES",
    "CONTACT"
  ];

  return (
    <>
      {/* Scroll Progress Bar at the top of the page */}
      <div className="scroll-progress-bar fixed top-0 left-0 w-full h-[3px] bg-champagne z-[9999] origin-left scale-x-0 pointer-events-none" />

      {/* 13 - Film Grain Texture Overlay */}
      <div className="film-grain pointer-events-none" />

      {/* 01 - Cinematic Preloader */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      {/* Main Website Experience (visible after loading or fading in) */}
      <div className={`transition-opacity duration-1000 ${isLoading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        
        {/* Custom Circular Cursor for desktop */}
        <CustomCursor />

        {/* Global Sticky Navigation */}
        <Navbar />

        {/* Floating Chapter Counter on Desktop */}
        <div className="hidden lg:block fixed left-6 bottom-12 z-[900] select-none pointer-events-none font-sans text-xs tracking-[0.3em] text-champagne/80 mix-blend-difference font-semibold">
          <span>0{currentChapter} / 07</span>
          <span className="text-[10px] text-ivory/50 ml-4 border-l border-ivory/20 pl-4 uppercase tracking-[0.2em] font-normal">
            {chapterNames[currentChapter - 1]}
          </span>
        </div>

        {/* 01 - Cinematic Hero Section */}
        <Hero />

        {/* 02 - Intro Section (switches to warm ivory background) */}
        <Intro />

        {/* 03 - The Founder Section (AUTA & Weddings) */}
        <Founder />

        {/* 04 - ITN Avurudu Kumara 2021 Milestone Chapter (burgundy background) */}
        <ITNMilestone />

        {/* 05 & 06 - Heritage Section, Transition Bar & Collage Grid (unified in one black block) */}
        <Heritage />

        {/* 07 - Education Section (switches to warm ivory background) */}
        <Education />

        {/* 08 - Selected Frames Fullscreen Gallery */}
        <Gallery />

        {/* 09 & Footer - Contact & Footer */}
        <ContactFooter />
      </div>
    </>
  );
}

export default App;
