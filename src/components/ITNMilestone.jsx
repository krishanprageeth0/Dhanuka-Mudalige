import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ITNMilestone = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Line-by-line GSAP Scroll Reveal Animation for ITN title
    gsap.fromTo(
      '.itn-split-line',
      { y: '105%', rotate: 2 },
      {
        y: '0%',
        rotate: 0,
        duration: 1.1,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );

    // Reveal sessional texts
    gsap.fromTo(
      '.itn-reveal',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );

    // Parallax on overlapping images
    const images = containerRef.current.querySelectorAll('.itn-img');
    images.forEach((img, idx) => {
      gsap.fromTo(
        img,
        { yPercent: 4 * (idx + 1) },
        {
          yPercent: -4 * (idx + 1),
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
  }, []);

  return (
    <section
      ref={containerRef}
      id="milestone-2021"
      className="relative w-full bg-gradient-to-b from-[#4A080A] to-[#080806] py-20 md:py-36 px-6 md:px-12 flex items-center justify-center overflow-hidden select-none"
    >
      {/* Background Graphic Year (Enormous low-opacity red outline) */}
      <div
        className="absolute top-1/2 left-[5%] md:left-[10%] -translate-y-1/2 text-[40vw] md:text-[32vw] font-serif font-bold pointer-events-none select-none z-0 tracking-tighter leading-none"
        style={{ 
          WebkitTextStroke: '2px rgba(74, 8, 10, 0.25)', 
          color: 'transparent',
          fontFamily: 'Cormorant Garamond, serif'
        }}
      >
        2021
      </div>

      <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center relative z-10">
        
        {/* LEFT COLUMN: Text Details (Center-aligned on mobile) */}
        <div className="col-span-1 lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left justify-center gap-6 select-none w-full">
          <div className="itn-reveal flex flex-col items-center lg:items-start gap-1">
            <span className="text-[10px] font-sans tracking-[0.35em] text-champagne uppercase font-bold">
              NATIONAL TELEVISION /
            </span>
            <span className="text-[10px] font-sans tracking-[0.35em] text-champagne uppercase font-bold">
              MILESTONE
            </span>
          </div>

          {/* Heading Line Reveal */}
          <h2 className="font-serif text-[10vw] sm:text-[8vw] md:text-[5vw] lg:text-[5.5vw] text-champagne font-light leading-[1.05] uppercase tracking-wide text-center lg:text-left flex flex-col items-center lg:items-start gap-1 overflow-hidden">
            <span className="block overflow-hidden py-1">
              <span className="itn-split-line inline-block origin-left translate-y-[105%]">ITN</span>
            </span>
            <span className="block overflow-hidden py-1">
              <span className="itn-split-line inline-block origin-left translate-y-[105%]">AVURUDU KUMARA</span>
            </span>
          </h2>

          <div className="itn-reveal flex items-baseline justify-center lg:justify-start gap-4 mt-2 w-full">
            <span className="font-serif text-[15vw] md:text-[8vw] text-champagne font-bold leading-none">
              2
            </span>
            <div className="flex flex-col items-start">
              <span className="font-sans text-[11px] md:text-xs tracking-[0.25em] text-champagne uppercase font-semibold">
                ND
              </span>
              <span className="font-sans text-[11px] md:text-xs tracking-[0.25em] text-champagne uppercase font-semibold">
                RUNNERS-UP
              </span>
            </div>
            {/* 2021 gold accent */}
            <span className="font-serif text-sm text-champagne italic ml-6">
              2021
            </span>
          </div>

          <p className="itn-reveal font-sans text-xs sm:text-sm text-ivory/60 leading-relaxed font-light max-w-sm text-center lg:text-left">
            A defining moment that celebrated culture, confidence and character on a national stage.
          </p>
        </div>

        {/* RIGHT COLUMN: Overlapping Moodboard Gallery (Full Color, optimized responsive positioning) */}
        <div className="col-span-1 lg:col-span-7 flex justify-center items-center py-10 lg:py-0">
          <div className="relative flex items-center justify-center w-full min-h-[400px] sm:min-h-[500px]">
            
            {/* Photo 1: ITN portrait (left) - Runway walk */}
            <div className="itn-img absolute left-0 w-[44%] md:w-[42%] aspect-[3/4] border border-ivory/10 shadow-2xl z-10 bg-[#080806] top-[20px] md:top-auto">
              <img
                src="/assets/images/itn/itn_1.jpg"
                alt="ITN Stage hands together traditional greeting"
                className="w-full h-full object-cover transition-all duration-700"
                loading="lazy"
              />
            </div>

            {/* Photo 2: ITN sash / award photograph (middle higher) - Hands-together traditional greeting */}
            <div className="itn-img absolute left-[26%] md:left-[28%] top-[-20px] md:top-[-40px] w-[48%] md:w-[45%] aspect-[3/4] border border-ivory/10 shadow-2xl z-20 bg-[#080806]">
              <img
                src="/assets/images/itn/itn_2.jpg"
                alt="ITN sash award photo being crowned by judge"
                className="w-full h-full object-cover transition-all duration-700"
                loading="lazy"
              />
            </div>

            {/* Photo 3: sashed/crowned by the judge (right lower) - Sashing */}
            <div className="itn-img absolute right-0 bottom-[-20px] md:bottom-[-40px] w-[40%] md:w-[38%] aspect-[3/4] border border-ivory/10 shadow-2xl z-10 bg-[#080806]">
              <img
                src="/assets/images/itn/itn_3.jpg"
                alt="ITN yellow pink runway photo walk"
                className="w-full h-full object-cover transition-all duration-700"
                loading="lazy"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ITNMilestone;
