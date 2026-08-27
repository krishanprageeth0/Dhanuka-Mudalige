import React from 'react';

const ContactFooter = () => {
  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer id="contact" className="w-full flex flex-col">
      {/* SECTION 11: CONTACT */}
      <section className="w-full bg-[#F2EEE5] text-[#080806] py-24 md:py-36 px-6 md:px-12 flex items-center justify-center select-none">
        <div className="max-w-[1400px] w-full flex flex-col justify-between gap-16 md:gap-24">
          
          {/* TOP PART (Centered on mobile) */}
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end w-full gap-8 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start gap-6">
              <span className="text-[10px] font-sans tracking-[0.35em] text-[#080806]/50 uppercase font-bold">
                LET'S CREATE SOMETHING
              </span>
              <h2 className="font-serif text-[15vw] md:text-[9vw] lg:text-[10vw] leading-[0.85] font-light uppercase tracking-tight text-[#080806] text-center md:text-left">
                LET'S<br />TALK.
              </h2>
            </div>

            {/* Giant responsive arrow (Centered on mobile) */}
            <a
              href="mailto:dhanukanilupul3@gmail.com"
              className="text-[20vw] md:text-[12vw] font-serif leading-none text-[#080806] hover:text-champagne transition-all duration-500 transform hover:translate-x-4 hover:-translate-y-4 hover:scale-105 inline-block cursor-none hover-link mx-auto md:mx-0"
            >
              ↗
            </a>
          </div>

          {/* BOTTOM PART (7 Column Grid - Centered on mobile viewport) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 pt-16 border-t border-[#080806]/10 w-full text-center lg:text-left">
            {/* Col 1: Email */}
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#080806]/45 uppercase font-bold">
                EMAIL
              </span>
              <a
                href="mailto:dhanukanilupul3@gmail.com"
                className="text-[11px] font-sans font-medium text-[#080806] hover:text-champagne transition-colors mt-2 select-all cursor-none hover-link break-all text-center lg:text-left"
              >
                dhanukanilupul3@gmail.com
              </a>
            </div>

            {/* Col 2: Phone */}
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#080806]/45 uppercase font-bold">
                PHONE
              </span>
              <a
                href="tel:+94755921734"
                className="text-[11px] font-sans font-medium text-[#080806] hover:text-champagne transition-colors mt-2 select-all cursor-none hover-link whitespace-nowrap"
              >
                +94 75 592 1734
              </a>
            </div>

            {/* Col 3: Instagram */}
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#080806]/45 uppercase font-bold">
                INSTAGRAM
              </span>
              <a
                href="https://instagram.com/dhanuka_nilupul"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-sans font-medium text-[#080806] hover:text-champagne transition-colors mt-2 cursor-none hover-link"
              >
                @dhanuka_nilupul
              </a>
            </div>

            {/* Col 4: TikTok */}
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#080806]/45 uppercase font-bold">
                TIKTOK
              </span>
              <a
                href="https://tiktok.com/@dhanuka_mudalige"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-sans font-medium text-[#080806] hover:text-champagne transition-colors mt-2 cursor-none hover-link"
              >
                @dhanuka_mudalige
              </a>
            </div>

            {/* Col 5: Employment */}
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#080806]/45 uppercase font-bold">
                EMPLOYMENT
              </span>
              <span className="text-[11px] font-sans font-medium text-[#080806] mt-2 cursor-default">
                GSS International
              </span>
            </div>

            {/* Col 6: AUTA */}
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#080806]/45 uppercase font-bold">
                AUTA CLOTHING
              </span>
              <a
                href="https://autaclothing.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-sans font-medium text-[#080806] hover:text-champagne transition-colors mt-2 cursor-none hover-link"
              >
                autaclothing.lk
              </a>
            </div>

            {/* Col 7: Weddings */}
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#080806]/45 uppercase font-bold">
                WEDDINGS BY AUTA
              </span>
              <a
                href="#auta-brands"
                className="text-[11px] font-sans font-medium text-[#080806] hover:text-champagne transition-colors mt-2 cursor-none hover-link"
              >
                weddingsbyauta.lk
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 12: FOOTER */}
      <section className="w-full bg-[#080806] text-ivory py-12 px-6 md:px-12 border-t border-ivory/5 select-none">
        <div className="max-w-[1400px] w-full mx-auto flex flex-col gap-8">
          
          <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6">
            {/* Left */}
            <a
              href="#hero"
              className="font-serif text-lg font-bold tracking-[0.2em] text-ivory hover:text-champagne transition-colors"
            >
              DM.
            </a>

            {/* Center */}
            <div className="font-serif text-sm tracking-[0.2em] text-ivory/60 uppercase">
              DHANUKA MUDALIGE
            </div>

            {/* Right */}
            <button
              onClick={scrollToTop}
              className="text-[10px] font-sans tracking-[0.2em] text-champagne hover:text-ivory transition-colors uppercase font-semibold cursor-none hover-link"
            >
              BACK TO TOP ↑
            </button>
          </div>

          {/* Copyright Line */}
          <div className="flex flex-col sm:flex-row justify-between items-center border-t border-ivory/5 pt-6 text-ivory/20 font-sans text-[8px] tracking-[0.25em] uppercase w-full gap-4 text-center sm:text-left">
            <span>© 2026 Dhanuka Mudalige. All Rights Reserved.</span>
            <span>CINEMATIC DIGITAL IDENTITY</span>
          </div>

        </div>
      </section>
    </footer>
  );
};

export default ContactFooter;
