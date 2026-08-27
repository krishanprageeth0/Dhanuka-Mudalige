import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const images = [
    { src: '/assets/images/gallery/profile_3.jpg', title: 'AUTA STYLE LOOKBOOK' },
    { src: '/assets/images/gallery/heritage_1.jpg', title: 'HERITAGE DIALOG' },
    { src: '/assets/images/gallery/itn_3.jpg', title: 'NATIONAL PAGEANT 2021' },
    { src: '/assets/images/gallery/itn_4.jpg', title: 'TRADITIONAL RUNWAY' },
    { src: '/assets/images/gallery/heritage_5.jpg', title: 'CULTURAL EXPRESSION' },
    { src: '/assets/images/gallery/profile_2.jpg', title: 'PORTRAIT STUDY' }
  ];

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'unset';
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section
      id="selected-frames"
      className="w-full bg-[#080806] text-ivory py-24 md:py-36 px-6 md:px-12 flex items-center justify-center select-none"
    >
      <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Heading and Sublabel (Centered on mobile) */}
        <div className="col-span-1 lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 select-none self-start md:pt-4 w-full">
          <div className="flex flex-col items-center lg:items-start gap-3 w-full">
            <h2 className="font-serif text-3xl md:text-4xl text-champagne leading-none uppercase tracking-widest font-normal text-center lg:text-left">
              SELECTED<br />FRAMES
            </h2>
            <div className="mt-2">
              <span className="text-[10px] font-sans tracking-[0.25em] text-champagne uppercase font-bold border-b border-champagne pb-1 cursor-pointer hover:text-ivory transition-colors">
                VIEW IMAGE ↗
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Horizontal Row of 6 Images */}
        <div className="col-span-1 lg:col-span-9 w-full">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => openLightbox(idx)}
                className="gallery-item-hover relative aspect-[3/4] overflow-hidden border border-ivory/10 shadow-lg group cursor-none bg-[#080806] transition-all duration-300"
              >
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-[#080806]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                  <span className="text-[9px] font-sans tracking-[0.2em] text-champagne uppercase font-bold">
                    VIEW ↗
                  </span>
                </div>
                
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-103 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-[#080806]/98 z-[9999] flex flex-col items-center justify-center p-6 md:p-12"
          onClick={closeLightbox}
        >
          {/* Close trigger */}
          <button
            onClick={closeLightbox}
            className="absolute top-8 right-8 text-ivory/60 hover:text-champagne transition-colors p-2 z-[10000] cursor-none hover-link"
            aria-label="Close Lightbox"
          >
            <X size={24} />
          </button>

          {/* Left arrow */}
          <button
            onClick={prevImage}
            className="absolute left-6 md:left-12 text-ivory/40 hover:text-champagne transition-colors p-3 z-[10000] cursor-none hover-link"
            aria-label="Previous Image"
          >
            <ChevronLeft size={36} />
          </button>

          {/* Core photo container */}
          <div
            className="relative max-w-[85vw] max-h-[75vh] md:max-h-[80vh] flex flex-col items-center gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].title}
              className="max-w-full max-h-full object-contain border border-ivory/10 shadow-2xl"
            />
            {/* Description */}
            <div className="text-center flex flex-col gap-2 select-none">
              <span className="text-[10px] font-sans tracking-[0.35em] text-champagne uppercase font-bold">
                FRAME 0{lightboxIndex + 1} OF 0{images.length}
              </span>
              <h4 className="font-serif text-xl md:text-2xl text-ivory font-light tracking-widest uppercase">
                {images[lightboxIndex].title}
              </h4>
            </div>
          </div>

          {/* Right arrow */}
          <button
            onClick={nextImage}
            className="absolute right-6 md:right-12 text-ivory/40 hover:text-champagne transition-colors p-3 z-[10000] cursor-none hover-link"
            aria-label="Next Image"
          >
            <ChevronRight size={36} />
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
