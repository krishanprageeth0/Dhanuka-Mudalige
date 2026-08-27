import React, { useState, useEffect } from 'react';
import gsap from 'gsap';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP animation triggers when menu opens
  useEffect(() => {
    if (menuOpen) {
      // Prevent body scrolling when menu is open
      document.body.style.overflow = 'hidden';

      // GSAP Entrance Animations
      gsap.fromTo(
        '.menu-overlay',
        { opacity: 0, y: -40 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power4.out', overwrite: 'auto' }
      );

      gsap.fromTo(
        '.menu-link-item',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power3.out',
          delay: 0.15,
          overwrite: 'auto'
        }
      );

      gsap.fromTo(
        '.menu-footer-item',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.45,
          overwrite: 'auto'
        }
      );
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [menuOpen]);

  // Handle menu exit smoothly
  const handleCloseMenu = () => {
    const tl = gsap.timeline({
      onComplete: () => {
        setMenuOpen(false);
      }
    });

    tl.to('.menu-link-item', { 
      opacity: 0, 
      y: -25, 
      duration: 0.35, 
      stagger: 0.04, 
      ease: 'power2.in',
      overwrite: 'auto'
    });

    tl.to('.menu-overlay', { 
      opacity: 0, 
      y: -40, 
      duration: 0.45, 
      ease: 'power3.inOut',
      overwrite: 'auto'
    }, '-=0.2');
  };

  // Safe navigation click handler
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    handleCloseMenu();
    
    // Slight delay to allow exit animation to complete before scroll
    setTimeout(() => {
      const targetEl = document.querySelector(href);
      if (targetEl && window.lenis) {
        window.lenis.scrollTo(targetEl, { offset: 0, duration: 1.4 });
      } else if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 450);
  };

  const links = [
    { label: 'ABOUT', href: '#intro' },
    { label: 'AUTA', href: '#auta-brands' },
    { label: 'STORY', href: '#milestone-2021' },
    { label: 'HERITAGE', href: '#rooted-heritage' },
    { label: 'EDUCATION', href: '#education' },
    { label: 'GALLERY', href: '#selected-frames' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      {/* Global Sticky Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 w-full z-[990] py-6 px-6 md:px-12 flex items-center justify-between transition-all duration-500 font-sans ${
          scrolled
            ? 'bg-[#080806]/85 backdrop-blur-md border-b border-ivory/5 py-4'
            : 'bg-transparent'
        }`}
      >
        {/* LEFT Logo */}
        <a
          href="#hero"
          className="text-base md:text-lg font-serif font-bold tracking-[0.2em] text-ivory hover:text-champagne transition-colors"
        >
          DM.
        </a>

        {/* CENTER Links (Desktop only) */}
        <div className="hidden md:flex items-center gap-10">
          {links.filter((l) => l.label !== 'EDUCATION' && l.label !== 'CONTACT').map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[12px] uppercase tracking-[0.25em] font-medium text-ivory/80 hover:text-champagne transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* RIGHT Hamburger Button */}
        <div>
          <button
            onClick={() => {
              if (menuOpen) {
                handleCloseMenu();
              } else {
                setMenuOpen(true);
              }
            }}
            className="flex items-center gap-3 cursor-none hover-link group"
          >
            <span className="text-[11px] md:text-[12px] uppercase tracking-[0.2em] font-bold text-ivory group-hover:text-champagne transition-colors duration-300">
              {menuOpen ? 'CLOSE' : 'MENU'}
            </span>
            
            {/* Custom morphing hamburger icon lines */}
            <div className="w-5 h-4 flex flex-col justify-between items-center relative">
              <span className={`w-5 h-[1.5px] bg-ivory group-hover:bg-champagne transition-all duration-300 origin-left ${menuOpen ? 'rotate-[35deg] translate-y-[-1px] translate-x-[2px]' : ''}`} />
              <span className={`w-5 h-[1.5px] bg-ivory group-hover:bg-champagne transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`w-5 h-[1.5px] bg-ivory group-hover:bg-champagne transition-all duration-300 origin-left ${menuOpen ? '-rotate-[35deg] translate-y-[1px] translate-x-[2px]' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Full-screen Menu Overlay Portal (shown/hidden with GSAP overlay) */}
      <div
        className={`menu-overlay fixed inset-0 bg-[#080806] z-[995] flex flex-col justify-between p-8 md:p-16 transition-all duration-500 overflow-hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{ willChange: 'transform, opacity' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between w-full">
          <span className="font-serif text-lg md:text-xl font-bold tracking-[0.2em] text-champagne select-none">
            DM.
          </span>
          <button
            onClick={handleCloseMenu}
            className="flex items-center gap-3 cursor-none hover-link group"
          >
            <span className="text-[11px] md:text-[12px] uppercase tracking-[0.2em] font-bold text-ivory group-hover:text-champagne transition-colors duration-300">
              CLOSE
            </span>
            <div className="w-5 h-4 flex flex-col justify-between items-center relative">
              <span className="w-5 h-[1.5px] bg-ivory group-hover:bg-champagne transition-all duration-300 origin-left rotate-[35deg] translate-y-[-1px] translate-x-[2px]" />
              <span className="w-5 h-[1.5px] bg-ivory group-hover:bg-champagne transition-all duration-300 opacity-0 scale-x-0" />
              <span className="w-5 h-[1.5px] bg-ivory group-hover:bg-champagne transition-all duration-300 origin-left -rotate-[35deg] translate-y-[1px] translate-x-[2px]" />
            </div>
          </button>
        </div>

        {/* Links list in Center with GSAP reveal animations */}
        <div className="flex flex-col gap-4 md:gap-6 items-center text-center my-auto">
          {links.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="menu-link-item font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ivory hover:text-champagne transition-colors duration-300 tracking-wide inline-block"
            >
              <span className="text-champagne/45 font-sans text-[10px] md:text-xs mr-4 font-bold tracking-widest align-middle">
                0{idx + 1}
              </span>
              {link.label}
            </a>
          ))}
        </div>

        {/* Footer info inside overlay */}
        <div className="menu-footer-item flex flex-col md:flex-row items-center justify-between border-t border-ivory/10 pt-8 w-full gap-4 text-center md:text-left select-none">
          <div className="font-sans text-[9px] text-ivory/40 tracking-[0.3em] uppercase">
            COLOMBO, SRI LANKA <br className="md:hidden" /> // 6.9271° N, 79.8612° E
          </div>
          <div className="font-sans text-[9px] text-ivory/40 tracking-[0.2em] uppercase">
            DHANUKA MUDALIGE — 2026
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
