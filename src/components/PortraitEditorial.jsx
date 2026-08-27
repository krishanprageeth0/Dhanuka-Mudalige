import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PortraitEditorial = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Reveal parallax on lifestyle images
    const elements = containerRef.current.querySelectorAll('.editorial-img');
    elements.forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: 5 },
        {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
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
      className="w-full bg-[#080808] text-ivory py-24 md:py-36 px-6 md:px-12 flex items-center justify-center select-none"
    >
      <div className="max-w-[1400px] w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-stretch">
        
        {/* LEFT COLUMN: One Tall Portrait */}
        <div className="col-span-1 md:col-span-6 flex flex-col justify-center">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-ivory/10 shadow-2xl">
            <img
              src="/assets/images/hero/profile_2.jpg"
              alt="Lifestyle Dhanuka Polo Sunglasses"
              className="editorial-img w-full h-full object-cover"
              loading="lazy"
            />
            {/* Elegant tiny caption */}
            <div className="absolute bottom-4 left-4 z-10 bg-[#080808]/50 backdrop-blur-md px-2 py-1 border border-ivory/10">
              <span className="text-[7.5px] font-sans tracking-[0.25em] text-champagne uppercase font-bold">
                LIFESTYLE // 01
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Typography Top, Two Small Images Bottom */}
        <div className="col-span-1 md:col-span-6 flex flex-col justify-between gap-12 md:pl-6">
          
          {/* RIGHT TOP: Large statement */}
          <div className="flex flex-col gap-4 pt-4">
            <span className="text-[10px] font-sans tracking-[0.35em] text-champagne uppercase font-bold">
              05 / PERSPECTIVE
            </span>
            <h2 className="font-serif text-[8vw] sm:text-[6vw] md:text-[4vw] lg:text-[3.8vw] leading-[1.1] font-light uppercase tracking-wide text-ivory">
              BEYOND<br />BUSINESS.
            </h2>
            <p className="font-sans text-xs md:text-sm text-ivory/50 leading-relaxed font-light max-w-md mt-2">
              Every venture, every shoot, and every milestone is connected by a singular design: creating visual clarity and expressing true identity.
            </p>
          </div>

          {/* RIGHT BOTTOM: Two smaller images side-by-side */}
          <div className="grid grid-cols-2 gap-6 mt-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-ivory/10 shadow-lg">
              <img
                src="/assets/images/hero/profile_3.jpg"
                alt="Lifestyle Dhanuka White Shirt"
                className="editorial-img w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 z-10 bg-[#080808]/50 backdrop-blur-md px-2 py-0.5 border border-ivory/10">
                <span className="text-[7px] font-sans tracking-[0.2em] text-champagne uppercase font-semibold">
                  OUTDOOR // 02
                </span>
              </div>
            </div>

            <div className="relative aspect-[3/4] w-full overflow-hidden border border-ivory/10 shadow-lg">
              <img
                src="/assets/images/hero/profile_4.jpg"
                alt="Lifestyle Dhanuka Casual Seated"
                className="editorial-img w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 z-10 bg-[#080808]/50 backdrop-blur-md px-2 py-0.5 border border-ivory/10">
                <span className="text-[7px] font-sans tracking-[0.2em] text-champagne uppercase font-semibold">
                  CASUAL // 03
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PortraitEditorial;
