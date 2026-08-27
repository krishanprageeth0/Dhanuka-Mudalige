import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Intro = () => {
  const containerRef = useRef(null);
  const portraitRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Parallax on overlapping cutout image (only active when visible on desktop)
    if (window.innerWidth > 768) {
      gsap.fromTo(
        portraitRef.current,
        { yPercent: 6 },
        {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Line-by-line GSAP Scroll Reveal Animation
    gsap.fromTo(
      '.intro-split-line',
      { y: '105%', rotate: 2 },
      {
        y: '0%',
        rotate: 0,
        duration: 1.1,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 85%',
        },
      }
    );
  }, []);

  return (
    <section
      id="intro"
      ref={containerRef}
      className="w-full bg-[#F2EEE5] text-[#080806] py-16 md:py-24 px-6 md:px-12 flex items-center justify-center relative overflow-visible select-none"
    >
      <div className="max-w-[1400px] w-full grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-12 items-center relative overflow-visible">
        
        {/* LEFT COLUMN: Title & Portrait Overlay (Col span 8) */}
        <div className="col-span-1 md:col-span-8 relative z-10 overflow-visible flex flex-col items-center md:items-start w-full">
          <div className="relative inline-block overflow-visible w-full flex justify-center md:justify-start">
            
            {/* Split Lines Container Heading */}
            <h2
              ref={textRef}
              className="font-serif text-[8vw] sm:text-[6vw] md:text-[4vw] lg:text-[4.2vw] leading-[1.05] font-light uppercase tracking-tight text-[#080806] select-none text-center md:text-left flex flex-col items-center md:items-start gap-1 overflow-hidden"
            >
              <span className="block overflow-hidden py-1">
                <span className="intro-split-line inline-block origin-left translate-y-[105%]">NOT JUST</span>
              </span>
              <span className="block overflow-hidden py-1">
                <span className="intro-split-line inline-block origin-left translate-y-[105%]">ONE IDENTITY.</span>
              </span>
            </h2>

            {/* Overlapping transparent PNG cutout (Hidden on mobile to preserve layout cleanliness, visible on desktop/tablet) */}
            <div
              ref={portraitRef}
              className="hidden md:block absolute md:left-[89%] md:translate-x-0 top-[-100px] md:top-[-155px] w-[130px] sm:w-[170px] md:w-[230px] z-20 pointer-events-none overflow-visible"
            >
              <img
                src="/assets/images/hero/profile_4_cutout.png"
                alt="Dhanuka Mudalige transparent portrait cutout"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Minimal Details (Col span 4) */}
        <div className="col-span-1 md:col-span-4 flex flex-col items-center md:items-start justify-end h-full md:pl-8 select-none z-10 w-full">
          <div className="py-2 flex flex-col items-center md:items-start gap-5 relative w-full">
            
            {/* Vertical separator line matching the layout */}
            <div className="absolute left-[-24px] top-0 bottom-0 w-[1px] bg-[#080806]/15 hidden md:block" />

            <div>
              <h3 className="font-serif text-xl md:text-2xl text-[#080806] font-light text-center md:text-left">
                Dhanuka Mudalige, 29 Years
              </h3>
            </div>

            <div className="flex flex-col items-center md:items-start gap-2 pt-4 border-t border-[#080806]/15 text-xs md:text-sm w-full text-center md:text-left">
              <span className="font-sans font-normal text-[#080806]/85">
                Service Coordinator — GSS
              </span>
              <span className="font-sans font-normal text-[#080806]/85">
                Founder — AUTA Clothing
              </span>
              <span className="font-sans font-normal text-[#080806]/85">
                Founder — Weddings by AUTA
              </span>
            </div>

            {/* Separator line on right bottom */}
            <div className="w-16 h-[2px] bg-champagne mt-1" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Intro;
