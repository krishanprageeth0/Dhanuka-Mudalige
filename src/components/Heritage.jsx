import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Heritage = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // 1. Staggered Clip-Path Entrance Reveal Animation for the parent card boxes
    gsap.fromTo(
      '.heritage-reveal-box',
      { clipPath: 'inset(100% 0% 0% 0%)', scale: 0.96, opacity: 0.3 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1,
        opacity: 1,
        duration: 1.5,
        stagger: 0.25,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.heritage-reveal-trigger',
          start: 'top 85%',
        }
      }
    );

    // 2. Outlined SVG Text Draw Animation on Scroll
    gsap.fromTo(
      '.heritage-outline-text',
      { strokeDasharray: 1200, strokeDashoffset: 1200 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.heritage-reveal-trigger',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );

    // 3. Cinematic Parallax on images in grid (scrubbing scroll offset)
    const images = containerRef.current.querySelectorAll('.heritage-grid-img');
    images.forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('div'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
  }, []);

  return (
    <div id="rooted-heritage" ref={containerRef} className="w-full bg-[#080806] select-none py-12 md:py-16">
      
      {/* 07: HERITAGE TRANSITION BAR */}
      <div className="w-full flex items-center justify-center gap-4 py-8 px-6 relative z-10">
        {/* Left gold line */}
        <div className="h-[1px] bg-champagne/45 w-16 md:w-32 hidden sm:block animate-pulse" />
 
        <span className="font-serif text-[10px] sm:text-xs tracking-[0.35em] text-champagne font-light text-center uppercase whitespace-nowrap">
          FROM MODERN STYLE TO TIMELESS HERITAGE.
        </span>

        {/* Right gold line */}
        <div className="h-[1px] bg-champagne/45 w-16 md:w-32 hidden sm:block animate-pulse" />
      </div>

      {/* 08: ROOTED IN HERITAGE GRID */}
      <section className="relative w-full py-16 md:py-24 px-6 md:px-12 flex items-center justify-center overflow-hidden">
        
        {/* Large SVG Outlined Text in Background (Draws dynamically on scroll) */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          
          {/* ROOTED (Top Left) */}
          <div className="absolute left-[5%] md:left-[15%] top-[4%] w-[65%] md:w-[40%] pointer-events-none select-none z-0">
            <svg viewBox="0 0 500 120" className="w-full h-auto overflow-visible">
              <text
                x="0"
                y="90"
                className="heritage-outline-text font-serif font-extralight uppercase tracking-[0.2em]"
                fill="none"
                stroke="rgba(184, 154, 90, 0.35)"
                strokeWidth="1"
                fontSize="85"
                style={{ fontFamily: 'Cormorant Garamond, serif', willChange: 'stroke-dashoffset' }}
              >
                ROOTED
              </text>
            </svg>
          </div>

          {/* IN HERITAGE (Bottom Right) */}
          <div className="absolute right-[5%] bottom-[4%] w-[80%] md:w-[55%] pointer-events-none select-none z-0">
            <svg viewBox="0 0 700 120" className="w-full h-auto overflow-visible">
              <text
                x="100%"
                y="90"
                textAnchor="end"
                className="heritage-outline-text font-serif font-extralight uppercase tracking-[0.2em]"
                fill="none"
                stroke="rgba(184, 154, 90, 0.35)"
                strokeWidth="1"
                fontSize="80"
                style={{ fontFamily: 'Cormorant Garamond, serif', willChange: 'stroke-dashoffset' }}
              >
                IN HERITAGE
              </text>
            </svg>
          </div>

        </div>

        {/* Large Layout Grid Container */}
        <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
          
          {/* LEFT 4 COLUMNS: B&W Side Portrait */}
          <div className="col-span-1 lg:col-span-4 flex flex-col justify-end relative">
            {/* Added deep dark box-shadow for premium depth separation from near-black background */}
            <div 
              className="relative aspect-[3/4] w-full overflow-hidden border border-ivory/10 bg-[#080806] z-10"
              style={{
                boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.95), 0 35px 80px rgba(0, 0, 0, 0.9)'
              }}
            >
              <img
                src="/assets/images/heritage/heritage_1.jpg"
                alt="Traditional Dance B&W Portrait"
                className="heritage-grid-img w-full h-full object-cover grayscale scale-[1.16]"
                loading="lazy"
              />
            </div>
          </div>

          {/* MIDDLE 6 COLUMNS: 3 Vertical Costume Photos Side-by-Side (Trigger for Clip-Path reveal) */}
          <div className="col-span-1 lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end relative z-10 heritage-reveal-trigger">
            
            {/* Frame 01: Heritage */}
            <div className="flex flex-col gap-3">
              <div 
                className="heritage-reveal-box relative aspect-[3/4] w-full overflow-hidden border border-champagne/30 shadow-xl bg-[#080806]"
                style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              >
                <img
                  src="/assets/images/heritage/heritage_2.jpg"
                  alt="Heritage Movement 01"
                  className="heritage-grid-img w-full h-full object-cover scale-[1.16]"
                  loading="lazy"
                />
              </div>
              <div className="text-center py-1">
                <span className="text-[10px] font-sans tracking-[0.3em] text-champagne uppercase font-bold">
                  HERITAGE / 01
                </span>
              </div>
            </div>

            {/* Frame 02: Movement */}
            <div className="flex flex-col gap-3">
              <div 
                className="heritage-reveal-box relative aspect-[3/4] w-full overflow-hidden border border-ivory/10 shadow-xl bg-[#080806]"
                style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              >
                <img
                  src="/assets/images/heritage/heritage_3.jpg"
                  alt="Heritage Movement 02"
                  className="heritage-grid-img w-full h-full object-cover scale-[1.16]"
                  loading="lazy"
                />
              </div>
              <div className="text-center py-1">
                <span className="text-[10px] font-sans tracking-[0.3em] text-champagne uppercase font-bold">
                  MOVEMENT / 02
                </span>
              </div>
            </div>

            {/* Frame 03: Identity */}
            <div className="flex flex-col gap-3">
              <div 
                className="heritage-reveal-box relative aspect-[3/4] w-full overflow-hidden border border-ivory/10 shadow-xl bg-[#080806]"
                style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              >
                <img
                  src="/assets/images/heritage/heritage_4.jpg"
                  alt="Heritage Movement 03"
                  className="heritage-grid-img w-full h-full object-cover scale-[1.16]"
                  loading="lazy"
                />
              </div>
              <div className="text-center py-1">
                <span className="text-[10px] font-sans tracking-[0.3em] text-champagne uppercase font-bold">
                  IDENTITY / 03
                </span>
              </div>
            </div>

          </div>

          {/* RIGHT 2 COLUMNS: 3 Small Stacked Images */}
          <div className="col-span-1 lg:col-span-2 flex flex-col justify-start gap-4 relative z-10">
            <div className="flex flex-col gap-4">
              
              {/* Stack 1 (Traditional Pose) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-ivory/10 shadow-md">
                <img
                  src="/assets/images/heritage/heritage_5.jpg"
                  alt="Heritage traditional pose"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Stack 2 (B&W Chest Ornament) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-ivory/10 shadow-md">
                <img
                  src="/assets/images/heritage/heritage_6.jpg"
                  alt="Heritage B&W chest ornament detail"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Stack 3 (B&W Face close-up) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-ivory/10 shadow-md">
                <img
                  src="/assets/images/heritage/heritage_1.jpg"
                  alt="Heritage B&W face close-up"
                  className="w-full h-full object-cover grayscale"
                  loading="lazy"
                />
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Heritage;
