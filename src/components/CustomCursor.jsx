import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorType, setCursorType] = useState('default'); // 'default' | 'hover' | 'view'
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    // Check if device is touch-enabled
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setHidden(false);

    const cursor = cursorRef.current;
    const ring = ringRef.current;

    // quickTo for lag-free cursor tracking
    const xCursorTo = gsap.quickTo(cursor, 'x', { duration: 0.1, ease: 'power3.out' });
    const yCursorTo = gsap.quickTo(cursor, 'y', { duration: 0.1, ease: 'power3.out' });
    const xRingTo = gsap.quickTo(ring, 'x', { duration: 0.3, ease: 'power3.out' });
    const yRingTo = gsap.quickTo(ring, 'y', { duration: 0.3, ease: 'power3.out' });

    const onMouseMove = (e) => {
      xCursorTo(e.clientX);
      yCursorTo(e.clientY);
      xRingTo(e.clientX);
      yRingTo(e.clientY);
    };

    const onMouseEnter = () => setHidden(false);
    const onMouseLeave = () => setHidden(true);

    window.addEventListener('mousemove', onMouseMove);
    document.body.addEventListener('mouseenter', onMouseEnter);
    document.body.addEventListener('mouseleave', onMouseLeave);

    // Event delegation for link/button hovers and gallery hovers
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], .hover-link');
      const galleryItem = e.target.closest('.gallery-item-hover, .hover-view');

      if (galleryItem) {
        setCursorType('view');
      } else if (target) {
        setCursorType('hover');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseOut = () => {
      setCursorType('default');
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.body.removeEventListener('mouseenter', onMouseEnter);
      document.body.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className="custom-cursor fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] mix-blend-difference hidden md:block">
      {/* Small Central Dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-champagne rounded-full pointer-events-none transition-transform duration-200"
        style={{
          transform: cursorType === 'view' ? 'scale(0)' : cursorType === 'hover' ? 'scale(1.5)' : 'scale(1)'
        }}
      />
      {/* Outer Ring / Badge */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -ml-5 -mt-5 rounded-full pointer-events-none transition-all duration-300 flex items-center justify-center font-sans uppercase font-semibold text-[9px] tracking-[0.2em]"
        style={{
          width: cursorType === 'view' ? '80px' : '40px',
          height: cursorType === 'view' ? '80px' : '40px',
          marginLeft: cursorType === 'view' ? '-40px' : '-20px',
          marginTop: cursorType === 'view' ? '-40px' : '-20px',
          border: cursorType === 'view' ? 'none' : '1px solid rgba(197, 168, 128, 0.4)',
          backgroundColor: cursorType === 'view' ? '#c5a880' : 'transparent',
          color: cursorType === 'view' ? '#0a0a0a' : 'transparent',
          mixBlendMode: cursorType === 'view' ? 'normal' : 'difference'
        }}
      >
        {cursorType === 'view' && <span className="animate-fade-in">VIEW</span>}
      </div>
    </div>
  );
};

export default CustomCursor;
