import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_ITEMS = [
  {
    num: '01',
    category: 'EDUCATION',
    title: 'Diploma in Business IT — SIBT',
    detail: 'SIBT Sri Lanka — Specialized in business computation and information systems.'
  },
  {
    num: '02',
    category: 'EDUCATION',
    title: 'Advanced Diploma in Business Management — NIBM',
    detail: 'National Institute of Business Management — Focused on business administration, strategy and operations.'
  },
  {
    num: '03',
    category: 'PAGEANT MILESTONE',
    title: 'ITN Avurudu Kumara 2021 — 2nd Runner-Up',
    detail: 'Celebrated cultural legacy, personality, and charisma on national television.'
  },
  {
    num: '04',
    category: 'BUSINESS VENTURE',
    title: 'AUTA Clothing — Founder',
    detail: 'Curating modern apparel, identity styles, and luxury streetwear fashion lines.'
  },
  {
    num: '05',
    category: 'BUSINESS VENTURE',
    title: 'Weddings by AUTA — Founder',
    detail: 'Designing timeless groom wear styling, visual aesthetics, and custom premium attire.'
  },
  {
    num: '06',
    category: 'CAREER MILESTONE',
    title: 'GSS International — Service Coordinator (Current)',
    detail: 'Global System Solutions — Coordinating operations and administrative processes for back-office solutions.'
  }
];

const Education = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // 1. Timeline vertical gold progress line draw on scroll
    gsap.fromTo(
      '.timeline-progress-line',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline-container',
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: true
        }
      }
    );

    // 2. Animate each timeline node point and content item when scrolled into viewport
    const items = containerRef.current.querySelectorAll('.timeline-item');
    items.forEach((item) => {
      const dot = item.querySelector('.timeline-dot');
      const content = item.querySelector('.timeline-content');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });

      tl.fromTo(
        dot,
        { scale: 0, backgroundColor: '#080806' },
        { scale: 1, backgroundColor: '#B89A5A', duration: 0.4, ease: 'back.out(2)' }
      ).fromTo(
        content,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power4.out' },
        '-=0.25'
      );
    });
  }, []);

  return (
    <section
      ref={containerRef}
      id="education"
      className="w-full bg-[#F2EEE5] text-[#080806] py-24 md:py-36 px-6 md:px-12 flex items-center justify-center relative overflow-hidden select-none"
    >
      <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start relative z-10">
        
        {/* Left Column: Vertical Text (Centered on mobile) */}
        <div className="col-span-1 lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left font-serif text-[12vw] md:text-[6.5vw] lg:text-[7vw] leading-[0.85] font-light uppercase tracking-tight text-[#080806] w-full lg:sticky lg:top-24">
          <span>JOUR</span>
          <span>NEY &</span>
          <span>CREDS</span>
          
          <div className="w-16 h-[2px] bg-champagne mt-8 hidden lg:block" />
        </div>

        {/* Right Column: Interactive Vertical Timeline */}
        <div className="col-span-1 lg:col-span-8 w-full relative pl-6 sm:pl-10 timeline-container">
          
          {/* Timeline background axis track line */}
          <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#080806]/10" />

          {/* Timeline active gold progress line (Draws on scroll) */}
          <div className="timeline-progress-line absolute left-0 top-2 bottom-2 w-[2px] bg-champagne origin-top scale-y-0" />

          {/* Timeline Items List */}
          <div className="flex flex-col gap-12 sm:gap-16 w-full">
            {TIMELINE_ITEMS.map((item, idx) => (
              <div 
                key={item.num + idx}
                className="timeline-item relative flex items-start w-full pl-6 sm:pl-10 text-left"
              >
                {/* Node dot on the timeline axis */}
                <div 
                  className="timeline-dot absolute left-[-6px] sm:left-[-7px] top-[6px] w-[14px] h-[14px] rounded-full border-2 border-champagne z-10 scale-0 shadow-[0_0_12px_rgba(184,154,90,0.6)]"
                  style={{ willChange: 'transform' }}
                />

                {/* Content Box */}
                <div 
                  className="timeline-content flex flex-col gap-2 w-full opacity-0 translate-x-[30px]"
                  style={{ willChange: 'transform, opacity' }}
                >
                  {/* Category & Step Number */}
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-xs md:text-sm font-bold text-champagne">
                      {item.num}
                    </span>
                    <span className="font-sans text-[8px] sm:text-[9px] tracking-[0.25em] text-[#080806]/40 uppercase font-bold">
                      {item.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl md:text-2xl text-[#080806]/90 font-light tracking-wide leading-tight">
                    {item.title}
                  </h3>

                  {/* Detail */}
                  <p className="font-sans text-xs sm:text-sm text-[#080806]/60 font-light leading-relaxed max-w-xl">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;
