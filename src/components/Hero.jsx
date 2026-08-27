import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const name1Ref = useRef(null);
  const name2Ref = useRef(null);

  useEffect(() => {
    // Entrance animations
    const tl = gsap.timeline();
    
    tl.fromTo(
      name1Ref.current,
      { y: '100%' },
      { y: '0%', duration: 1.2, ease: 'power4.out', delay: 0.5 }
    );
    tl.fromTo(
      name2Ref.current,
      { y: '100%' },
      { y: '0%', duration: 1.2, ease: 'power4.out' },
      '-=1.0'
    );
    tl.fromTo(
      imageRef.current,
      { scale: 1.15, opacity: 0 },
      { scale: 1.08, opacity: 1, duration: 1.8, ease: 'power3.out' },
      '-=1.5'
    );
    tl.fromTo(
      '.hero-fade-in',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.0, stagger: 0.2, ease: 'power3.out' },
      '-=1.0'
    );

    // Scroll parallax & zoom-out effect
    gsap.to(imageRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      scale: 1.0,
      yPercent: 8,
      ease: 'none',
    });

    // Horizontal shift on name (only on desktop to prevent mobile clipping)
    if (window.innerWidth > 768) {
      gsap.to(name1Ref.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        xPercent: -8,
        ease: 'none',
      });

      gsap.to(name2Ref.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        xPercent: 5,
        ease: 'none',
      });
    }

  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#080806] flex items-center overflow-hidden"
    >
      {/* Responsive layout: stacks vertically on mobile, row on desktop */}
      <div className="w-full min-h-screen flex flex-col md:flex-row items-stretch">
        
        {/* RIGHT IMAGE COLUMN (rendered first on mobile via order-1 for organic layout) */}
        <div 
          className="w-full md:w-[55%] h-[48vh] md:h-screen overflow-hidden z-10 relative order-1 md:order-2"
          style={{
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.95), md:boxShadow: "-30px 0 70px rgba(0, 0, 0, 0.95), -60px 0 120px rgba(0, 0, 0, 0.85)"'
          }}
        >
          {/* Mobile Vignette Overlay */}
          <div className="absolute inset-0 bg-[#080806]/40 z-15 md:hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080806] via-transparent to-transparent z-15 md:hidden" />
          
          <img
            ref={imageRef}
            src="/assets/images/hero/profile_2.jpg"
            alt="Dhanuka Mudalige Portrait"
            className="w-full h-full object-cover object-[center_15%] origin-center opacity-0 scale-[1.08] z-0"
          />
        </div>

        {/* LEFT TEXT COLUMN */}
        {/* Uses solid black background and center-alignment on mobile to give 100% contrast readability */}
        <div className="w-full md:w-[45%] flex flex-col justify-between items-center md:items-start text-center md:text-left pt-12 pb-16 px-6 md:px-12 z-20 bg-[#080806] md:bg-transparent order-2 md:order-1 shrink-0">
          
          {/* Top Label */}
          <div className="hero-fade-in text-[10px] md:text-[11px] tracking-[0.35em] text-champagne font-sans font-semibold uppercase">
            01 / PERSONAL PORTFOLIO
          </div>

          {/* Typography block */}
          <div className="my-auto select-none py-10 md:py-0 relative flex flex-col items-center md:items-start">
            
            {/* The relative container that extends into the right side on desktop */}
            <div className="relative md:w-[200%] z-10 flex flex-col items-center md:items-start">
              <div className="overflow-hidden">
                <h1
                  ref={name1Ref}
                  className="font-serif text-[13.5vw] sm:text-[12vw] md:text-[8.2vw] lg:text-[8.5vw] text-champagne leading-[0.85] uppercase font-light tracking-tight pointer-events-none block whitespace-nowrap text-center md:text-left"
                  style={{ textShadow: '0 0 20px rgba(8,8,6,0.6)' }}
                >
                  DHANUKA
                </h1>
              </div>
              
              <div className="overflow-hidden mt-2">
                <h1
                  ref={name2Ref}
                  className="font-serif text-[13.5vw] sm:text-[12vw] md:text-[8.2vw] lg:text-[8.5vw] text-champagne leading-[0.85] uppercase font-light tracking-tight pointer-events-none block whitespace-nowrap text-center md:text-left"
                  style={{ textShadow: '0 0 20px rgba(8,8,6,0.6)' }}
                >
                  MUDALIGE
                </h1>
              </div>
            </div>

            <div className="hero-fade-in flex flex-col gap-1.5 mt-8 md:mt-12 text-ivory/80 font-sans text-xs tracking-[0.25em] uppercase font-medium text-center md:text-left">
              <div>Founder • Creative Entrepreneur</div>
              <div className="text-champagne">Style / Culture / Vision</div>
            </div>
          </div>

          {/* Bottom simple gold circle CTA */}
          <div className="hero-fade-in flex items-center justify-center md:justify-start w-full">
            <a
              href="#intro"
              className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-champagne/45 flex flex-col items-center justify-center text-center cursor-none hover-link hover:border-ivory transition-colors duration-300"
            >
              <span className="text-[8px] md:text-[9px] font-sans tracking-[0.25em] text-champagne uppercase font-bold leading-tight">
                SCROLL
              </span>
              <span className="text-[7px] md:text-[8px] font-sans tracking-[0.25em] text-champagne uppercase font-bold leading-tight mt-0.5">
                TO EXPLORE
              </span>
              <span className="text-champagne font-serif text-xs md:text-sm leading-none mt-1">
                ↓
              </span>
            </a>
          </div>

        </div>

      </div>

      {/* Right Edge vertical text */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 writing-mode-vertical z-30 select-none hidden lg:block">
        <span className="text-[10px] tracking-[0.4em] font-sans text-ivory/30 uppercase font-medium">
          SRI LANKA — 2026
        </span>
      </div>
    </section>
  );
};

export default Hero;
