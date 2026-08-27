import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Transition = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const words = containerRef.current.querySelectorAll('.transition-word');
    const lines = containerRef.current.querySelectorAll('.transition-line');
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true,
      }
    });

    tl.fromTo(lines, { width: 0 }, { width: '80px', duration: 0.5, ease: 'power2.out' })
      .to(words, {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.3');

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === sectionRef.current) t.kill();
      });
    };
  }, []);

  const statement = "FROM MODERN STYLE TO TIMELESS HERITAGE.";
  const words = statement.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 bg-[#080808] flex items-center justify-center overflow-hidden z-20"
    >
      <div
        ref={containerRef}
        className="max-w-[90vw] md:max-w-[80vw] flex items-center justify-center gap-4 select-none"
      >
        {/* Left gold line */}
        <div className="transition-line h-[1px] bg-champagne/40 w-0 hidden sm:block" />

        <h2 className="font-serif text-xs sm:text-sm text-champagne font-light leading-none tracking-[0.35em] text-center uppercase whitespace-nowrap">
          {words.map((word, idx) => (
            <span
              key={idx}
              className="transition-word inline-block opacity-0 translate-y-2 mr-[0.35em] font-serif"
            >
              {word}
            </span>
          ))}
        </h2>

        {/* Right gold line */}
        <div className="transition-line h-[1px] bg-champagne/40 w-0 hidden sm:block" />
      </div>
    </section>
  );
};

export default Transition;
