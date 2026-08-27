import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AUTA_PREVIEWS = [
  '/assets/images/auta/auta_preview_1.jpg',
  '/assets/images/auta/auta_preview_2.jpg',
  '/assets/images/auta/auta_preview_3.jpg'
];

const WEDDINGS_PREVIEWS = [
  '/assets/images/gallery/profile_1.jpg',
  '/assets/images/gallery/heritage_3.jpg',
  '/assets/images/gallery/heritage_4.jpg'
];

const Founder = () => {
  const containerRef = useRef(null);
  const [activeBrand, setActiveBrand] = useState(null); // 'auta' | 'weddings' | null
  const [activeMobileBrand, setActiveMobileBrand] = useState(null); // 'auta' | 'weddings' | null
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Reveal animation for text blocks
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 80%',
    });

    gsap.fromTo(
      '.founder-fade-in',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      }
    );

    // Cinematic Parallax on Brand Images
    const brandImages = containerRef.current.querySelectorAll('section img');
    brandImages.forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('section'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Update mouse position and animate the floating cards (Desktop only)
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (window.innerWidth <= 768) return; // Skip mousemove logic on mobile/tablets
      
      setMousePos({ x: e.clientX, y: e.clientY });

      if (activeBrand) {
        const cards = document.querySelectorAll('.floating-hover-card');
        const offsets = [
          { x: -140, y: -200, rot: -12 },
          { x: 50, y: -240, rot: 10 },
          { x: -40, y: -90, rot: -6 }
        ];

        cards.forEach((card, idx) => {
          const offset = offsets[idx] || { x: 0, y: 0, rot: 0 };
          const delay = idx * 0.07;
          
          gsap.to(card, {
            x: e.clientX + offset.x,
            y: e.clientY + offset.y,
            rotation: offset.rot,
            duration: 0.6 + delay,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [activeBrand]);

  // Entrance animation for mobile stacked deck
  useEffect(() => {
    if (activeMobileBrand) {
      setTimeout(() => {
        const cards = document.querySelectorAll('.mobile-deck-card');
        gsap.fromTo(
          cards,
          { scale: 0.5, opacity: 0, y: 150 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.4)',
            overwrite: 'auto'
          }
        );
      }, 50);
    }
  }, [activeMobileBrand]);

  // Handle desktop hover enter
  const handleMouseEnter = (brand) => {
    if (window.innerWidth > 768) {
      setActiveBrand(brand);
      // Animate cards entry
      setTimeout(() => {
        const cards = document.querySelectorAll('.floating-hover-card');
        gsap.fromTo(
          cards,
          { scale: 0.4, opacity: 0, y: (i) => i * 30 + 50 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: 'back.out(1.5)',
            overwrite: 'auto'
          }
        );
      }, 10);
    }
  };

  // Handle desktop hover leave
  const handleMouseLeave = () => {
    if (window.innerWidth > 768) {
      const cards = document.querySelectorAll('.floating-hover-card');
      gsap.to(cards, {
        scale: 0.6,
        opacity: 0,
        duration: 0.3,
        stagger: 0.03,
        ease: 'power2.in',
        onComplete: () => setActiveBrand(null),
        overwrite: 'auto'
      });
    }
  };

  // Handle mobile/desktop click/tap (Universal fallback)
  const handleBrandClick = (brand) => {
    setActiveMobileBrand(brand);
  };

  // Close mobile deck
  const handleCloseMobileDeck = () => {
    const cards = document.querySelectorAll('.mobile-deck-card');
    gsap.to(cards, {
      scale: 0.5,
      opacity: 0,
      y: 100,
      duration: 0.4,
      stagger: 0.05,
      ease: 'power2.in',
      onComplete: () => setActiveMobileBrand(null),
      overwrite: 'auto'
    });
  };

  const currentPreviews = activeBrand === 'auta' ? AUTA_PREVIEWS : WEDDINGS_PREVIEWS;
  const currentMobilePreviews = activeMobileBrand === 'auta' ? AUTA_PREVIEWS : WEDDINGS_PREVIEWS;

  return (
    <div id="auta-brands" ref={containerRef} className="w-full bg-[#080806] select-none relative">
      
      {/* 1. Desktop Interactive Floating Hover Deck (overlay portal - hidden on mobile) */}
      {activeBrand && (
        <div className="fixed inset-0 pointer-events-none z-[950] hidden md:block">
          {currentPreviews.map((src, idx) => (
            <div
              key={src + idx}
              className="floating-hover-card fixed left-0 top-0 w-[140px] lg:w-[170px] aspect-[3/4] rounded-lg border border-ivory/15 shadow-[0_15px_35px_rgba(0,0,0,0.6)] overflow-hidden bg-[#080806]"
              style={{
                opacity: 0,
                transform: 'translate(-50%, -50%)',
                willChange: 'transform'
              }}
            >
              <img
                src={src}
                alt="Brand design sample preview"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* 2. Universal Tap-to-Reveal Brand Deck Overlay (shown on tap/click for mobile/tablet) */}
      {activeMobileBrand && (
        <div 
          className="fixed inset-0 bg-[#080806]/96 z-[9990] flex flex-col items-center justify-center p-6"
          onClick={handleCloseMobileDeck}
        >
          {/* Close Trigger Button */}
          <button 
            className="absolute top-8 right-8 text-ivory/60 hover:text-champagne font-sans text-xs tracking-[0.25em] uppercase font-bold p-3"
            onClick={(e) => {
              e.stopPropagation();
              handleCloseMobileDeck();
            }}
          >
            ✕ CLOSE
          </button>

          {/* Heading */}
          <div className="text-center mb-10 select-none">
            <span className="text-[10px] font-sans tracking-[0.3em] text-champagne uppercase font-bold">
              {activeMobileBrand === 'auta' ? 'AUTA CLOTHING' : 'WEDDINGS BY AUTA'}
            </span>
            <h3 className="font-serif text-2xl text-ivory mt-1.5 tracking-wide uppercase">
              DESIGN SAMPLES
            </h3>
          </div>

          {/* Stacked Cards Deck */}
          <div className="relative w-[260px] h-[340px] flex items-center justify-center">
            {currentMobilePreviews.map((src, idx) => {
              const rotations = [-10, 10, -3];
              const translates = [-35, 35, 0];
              const yOffsets = [-20, -10, 10];
              return (
                <div
                  key={src + idx}
                  className="mobile-deck-card absolute w-[180px] aspect-[3/4] rounded-lg border border-ivory/15 shadow-[0_25px_50px_rgba(0,0,0,0.85)] overflow-hidden bg-[#080806]"
                  style={{
                    transform: `rotate(${rotations[idx]}deg) translate(${translates[idx]}px, ${yOffsets[idx]}px)`,
                    zIndex: 10 + idx,
                    willChange: 'transform'
                  }}
                >
                  <img
                    src={src}
                    alt="AUTA Clothing/Guest Wear Sample Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              );
            })}
          </div>

          <p className="text-[9px] font-sans text-ivory/40 tracking-[0.25em] uppercase mt-12 text-center select-none animate-pulse">
            TAP ANYWHERE TO CLOSE
          </p>
        </div>
      )}

      {/* CHAPTER 01: AUTA */}
      <section 
        className="w-full flex flex-col md:flex-row items-stretch min-h-[480px] md:h-[58vh] lg:h-[62vh] border-b border-ivory/10 overflow-hidden relative active:bg-ivory/[0.02] transition-colors duration-300 cursor-pointer"
        onMouseEnter={() => handleMouseEnter('auta')}
        onMouseLeave={handleMouseLeave}
        onClick={() => handleBrandClick('auta')}
      >
        
        {/* Left Side: Brand Text Column (45% width) */}
        <div className="w-full md:w-[45%] bg-[#080806] flex flex-col items-center md:items-start justify-center text-center md:text-left px-8 md:px-16 py-12 relative overflow-hidden shrink-0 z-10">
          
          {/* Outlined '01' Behind Content */}
          <div 
            className="absolute left-1/2 -translate-x-1/2 md:left-auto md:right-16 md:translate-x-0 top-1/2 -translate-y-1/2 font-serif text-[28vw] md:text-[14vw] select-none pointer-events-none font-bold leading-none opacity-[0.6] md:opacity-100"
            style={{ 
              WebkitTextStroke: '1.5px rgba(242, 238, 230, 0.08)', 
              color: 'transparent',
              fontFamily: 'Cormorant Garamond, serif'
            }}
          >
            01
          </div>

          {/* Content Block */}
          <div className="founder-fade-in relative z-20 flex flex-col items-center md:items-start gap-2">
            <span className="text-[10px] md:text-[11px] font-sans tracking-[0.3em] text-champagne uppercase font-bold">
              FOUNDER
            </span>
            
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-champagne font-light uppercase tracking-wide leading-tight transition-all duration-300 hover:tracking-widest">
              AUTA
            </h2>
            
            <span className="text-[10px] md:text-[11px] font-sans tracking-[0.2em] text-ivory/60 uppercase font-medium mt-1">
              CLOTHING / IDENTITY / STYLE
            </span>

            {/* Tap indicator on Mobile viewports */}
            <span className="text-[8px] font-sans tracking-[0.2em] text-champagne/60 uppercase font-bold mt-2 md:hidden">
              Tap to view samples ↗
            </span>

            {/* Separator line under details */}
            <div className="w-16 h-[2px] bg-champagne mt-4 hidden md:block" />
          </div>
        </div>

        {/* Right Side: Image Column (55% width) */}
        <div className="w-full md:w-[55%] relative overflow-hidden h-[350px] md:h-auto z-0">
          {/* Gradient transition overlay on left to blend image with black column */}
          <div className="absolute inset-y-0 left-0 w-[120px] bg-gradient-to-r from-[#080806] to-transparent z-10 pointer-events-none hidden md:block" />
          
          <img
            src="/assets/images/hero/profile_3.jpg"
            alt="AUTA Editorial Brand Photo"
            className="w-full h-full object-cover object-[center_35%] scale-[1.16]"
            loading="lazy"
          />
        </div>

      </section>

      {/* CHAPTER 02: WEDDINGS BY AUTA */}
      <section 
        className="w-full flex flex-col-reverse md:flex-row items-stretch min-h-[480px] md:h-[58vh] lg:h-[62vh] border-b border-ivory/10 overflow-hidden relative active:bg-ivory/[0.02] transition-colors duration-300 cursor-pointer"
        onMouseEnter={() => handleMouseEnter('weddings')}
        onMouseLeave={handleMouseLeave}
        onClick={() => handleBrandClick('weddings')}
      >
        
        {/* Left Side: Image Column (55% width) */}
        <div className="w-full md:w-[55%] relative overflow-hidden h-[350px] md:h-auto z-0">
          {/* Gradient transition overlay on right to blend image with black column */}
          <div className="absolute inset-y-0 right-0 w-[120px] bg-gradient-to-l from-[#080806] to-transparent z-10 pointer-events-none hidden md:block" />
          
          <img
            src="/assets/images/hero/profile_1.jpg"
            alt="Weddings by AUTA Editorial Brand Photo"
            className="w-full h-full object-cover object-[center_35%] scale-[1.16]"
            loading="lazy"
          />
        </div>

        {/* Right Side: Brand Text Column (45% width) */}
        <div className="w-full md:w-[45%] bg-[#080806] flex flex-col items-center md:items-start justify-center text-center md:text-left px-8 md:px-16 py-12 relative overflow-hidden shrink-0 z-10">
          
          {/* Outlined '02' Behind Content */}
          <div 
            className="absolute left-1/2 -translate-x-1/2 md:left-auto md:right-16 md:translate-x-0 top-1/2 -translate-y-1/2 font-serif text-[28vw] md:text-[14vw] select-none pointer-events-none font-bold leading-none opacity-[0.6] md:opacity-100"
            style={{ 
              WebkitTextStroke: '1.5px rgba(242, 238, 230, 0.08)', 
              color: 'transparent',
              fontFamily: 'Cormorant Garamond, serif'
            }}
          >
            02
          </div>

          {/* Content Block */}
          <div className="founder-fade-in relative z-20 flex flex-col items-center md:items-start gap-2">
            <span className="text-[10px] md:text-[11px] font-sans tracking-[0.3em] text-champagne uppercase font-bold">
              FOUNDER
            </span>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-champagne font-light uppercase tracking-wide leading-tight transition-all duration-300 hover:tracking-widest">
              WEDDINGS<br />
              BY AUTA
            </h2>
            
            <span className="text-[9px] md:text-[10px] font-sans tracking-[0.18em] text-ivory/60 uppercase font-medium mt-1 leading-relaxed">
              MOMENTS DESIGNED TO BE REMEMBERED.
            </span>

            {/* Tap indicator on Mobile viewports */}
            <span className="text-[8px] font-sans tracking-[0.2em] text-champagne/60 uppercase font-bold mt-2 md:hidden">
              Tap to view samples ↗
            </span>

            {/* Separator line under details */}
            <div className="w-16 h-[2px] bg-champagne mt-4 hidden md:block" />
          </div>
        </div>

      </section>

    </div>
  );
};

export default Founder;
