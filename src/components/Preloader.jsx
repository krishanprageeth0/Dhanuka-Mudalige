import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });

    // Set initial states
    gsap.set(lineRef.current, { width: '0%' });

    // Animate
    tl.to(textRef.current, {
      duration: 0.6,
      opacity: 1,
      y: 0,
      ease: 'power3.out'
    })
    .to(lineRef.current, {
      duration: 1.0,
      width: '100px',
      ease: 'power2.inOut'
    }, '-=0.2')
    .to(textRef.current, {
      duration: 0.4,
      opacity: 0,
      y: -10,
      ease: 'power3.in',
      delay: 0.3
    })
    .to(lineRef.current, {
      duration: 0.3,
      opacity: 0,
      ease: 'power3.in'
    }, '-=0.3')
    .to(containerRef.current, {
      duration: 0.8,
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
      ease: 'power4.inOut'
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-charcoal z-[99999] flex flex-col items-center justify-center select-none"
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
    >
      <div className="flex flex-col items-center gap-3">
        {/* Editorial Initials & Full Name Transition */}
        <div className="overflow-hidden h-8 flex items-center justify-center">
          <h1
            ref={textRef}
            className="text-ivory font-serif uppercase tracking-[0.35em] text-sm md:text-base opacity-0 translate-y-6 flex gap-2 items-center"
          >
            <span className="text-champagne font-semibold font-serif">DM</span>
            <span className="text-[10px] md:text-xs text-ivory/60 font-sans tracking-[0.2em] font-light">•</span>
            <span className="font-light">DHANUKA MUDALIGE</span>
          </h1>
        </div>
        {/* Elegant champagne gold loading line */}
        <div className="h-[1px] bg-champagne/80" ref={lineRef} style={{ width: '0px' }} />
      </div>
    </div>
  );
};

export default Preloader;
