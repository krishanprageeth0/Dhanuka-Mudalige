import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BrandStatement = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      }
    );
  }, []);

  return (
    <section
      ref={containerRef}
      className="w-full min-h-[70vh] bg-[#080808] flex flex-col items-center justify-center px-6 py-24 text-center select-none"
    >
      <div
        ref={textRef}
        className="max-w-[1000px] w-full flex flex-col items-center justify-center gap-12"
      >
        {/* Massive Serif Statement */}
        <h2 className="font-serif text-[12vw] sm:text-[9vw] md:text-[6vw] lg:text-[5.5vw] text-ivory tracking-wider leading-[1.05] uppercase font-light">
          VISION<br />
          BECOMES<br />
          IDENTITY.
        </h2>

        {/* Separator line */}
        <div className="h-[1px] bg-champagne/30 w-24 my-2" />

        {/* Footer detail */}
        <div className="flex flex-col items-center gap-2">
          <p className="font-serif text-xl sm:text-2xl text-champagne tracking-widest font-light">
            DHANUKA MUDALIGE
          </p>
          <span className="text-[9px] font-sans tracking-[0.3em] text-ivory/40 uppercase">
            Founder / Entrepreneur / Creative Personality
          </span>
        </div>
      </div>
    </section>
  );
};

export default BrandStatement;
