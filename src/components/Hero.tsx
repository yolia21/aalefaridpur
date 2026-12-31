import React from "react";
import IslamicDivider from "./IslamicDivider";

const CornerFiligree: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 80 80"
    className={`notranslate w-14 h-14 sm:w-20 sm:h-20 text-gold-base/45 pointer-events-none select-none ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M4 76 V10 Q4 4 10 4 H76" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 68 V16 Q12 12 16 12 H68" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.75" />
    <path
      d="M12 12 C22 12, 26 16, 26 26 C16 26, 12 22, 12 12 Z"
      fill="#14533C"
      fillOpacity="0.55"
      stroke="currentColor"
      strokeWidth="0.9"
    />
    <path d="M26 26 L36 36" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
    <circle cx="38" cy="38" r="2.2" fill="currentColor" fillOpacity="0.7" />
    <circle cx="19" cy="19" r="1.6" fill="#E2C374" />
  </svg>
);

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-lapis-deep via-lapis-base to-[#081C26] text-cream-light py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-b-2 border-gold-base/40 shadow-2xl">
      {/* Subtle Islamic Geometric Girih Overlay */}
      <div
        aria-hidden="true"
        className="notranslate absolute inset-0 girih-pattern opacity-[0.045] pointer-events-none"
      />

      {/* Emerald radial aura behind the medallion */}
      <div
        aria-hidden="true"
        className="notranslate absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 34%, rgba(20, 83, 60, 0.34) 0%, rgba(13, 35, 58, 0.15) 45%, rgba(7, 22, 36, 0.78) 100%)"
        }}
      />

      {/* Ornate Shamsa (Sunburst) Geometric Medallion Watermark */}
      <div
        aria-hidden="true"
        className="notranslate absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      >
        <svg
          viewBox="0 0 400 400"
          className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] text-gold-base opacity-[0.07]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="200" cy="200" r="188" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="200" cy="200" r="165" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="200" cy="200" r="76" stroke="currentColor" strokeWidth="0.9" />
          {/* 16-point Shamsa Starburst */}
          {Array.from({ length: 16 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 22.5} 200 200)`}>
              <path
                d="M200 18 L214 68 L200 92 L186 68 Z"
                stroke="currentColor"
                strokeWidth="1"
                fill="#14533C"
                fillOpacity="0.35"
              />
              <line
                x1="200"
                y1="92"
                x2="200"
                y2="124"
                stroke="currentColor"
                strokeWidth="0.8"
              />
            </g>
          ))}
          {/* Inner 8-pointed Rub el Hizb */}
          <rect x="148" y="148" width="104" height="104" stroke="currentColor" strokeWidth="1.2" />
          <rect
            x="148"
            y="148"
            width="104"
            height="104"
            transform="rotate(45 200 200)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Mughal / Islamic Corner Filigree Brackets */}
      <CornerFiligree className="absolute top-4 start-4" />
      <CornerFiligree className="absolute top-4 end-4 -scale-x-100" />
      <CornerFiligree className="absolute bottom-4 start-4 -scale-y-100" />
      <CornerFiligree className="absolute bottom-4 end-4 -scale-x-100 -scale-y-100" />

      {/* Decorative Top Border Line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold-base to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Top Calligraphic Emblem inside 8-Pointed Rub el Hizb (۞) Gold-and-Emerald Seal */}
        <div className="notranslate relative mb-7 flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 select-none">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="absolute inset-0 w-full h-full drop-shadow-xl"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="60" cy="60" r="56" stroke="#C5A059" strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="2 4" />
            <rect
              x="22"
              y="22"
              width="76"
              height="76"
              fill="#0F3D2E"
              stroke="#C5A059"
              strokeWidth="1.8"
            />
            <rect
              x="22"
              y="22"
              width="76"
              height="76"
              transform="rotate(45 60 60)"
              fill="#14533C"
              fillOpacity="0.92"
              stroke="#E2C374"
              strokeWidth="1.8"
            />
            <circle cx="60" cy="60" r="31" fill="#0F3D2E" stroke="#E2C374" strokeWidth="1.1" />
          </svg>
          <span
            className="relative z-10 font-urdu text-2xl sm:text-3xl text-gold-light font-bold pt-1"
            dir="rtl"
          >
            سید
          </span>
        </div>

        {/* Sayyid Heritage Eyebrow Badge */}
        <div className="mb-4 inline-flex items-center gap-2 px-4 py-1 rounded-full border border-gold-base/45 bg-emerald-deep/75 text-gold-light text-[11px] font-sans font-semibold tracking-widest uppercase shadow-md">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-light" />
          <span>Ahl al-Bayt Heritage Archive</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold-light" />
        </div>

        {/* English Title & Subtitle */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gold-light font-extrabold tracking-tight max-w-4xl leading-tight">
          The Noble Lineage &amp; History <br />
          <span className="text-white font-medium text-2xl sm:text-3xl md:text-4xl block mt-2 tracking-wide">
            of the Faridpur Syeds
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-stone-300 text-sm sm:text-base md:text-lg font-sans font-light tracking-wide uppercase">
          A Record of Heritage, Spiritual Legacy, and Historical Migrations
        </p>

        {/* Ornamental Rub el Hizb Divider */}
        <IslamicDivider variant="dark" className="my-7" />

        {/* Dual-Language Nastaliq Calligraphy Header */}
        <div
          className="notranslate mb-8 font-urdu text-xl sm:text-2xl md:text-3xl text-gold-light flex flex-wrap items-center justify-center gap-x-5 gap-y-2 select-none"
          dir="rtl"
        >
          <span>آلِ بیت</span>
          <span className="text-gold-base/55 text-lg">۞</span>
          <span>ہجرتِ مدینہ</span>
          <span className="text-gold-base/55 text-lg">۞</span>
          <span>اولیاءِ کرام</span>
        </div>

        {/* Illuminated Manuscript Quote Block Container */}
        <div className="relative max-w-3xl mx-auto bg-gradient-to-br from-lapis-deep/75 via-emerald-deep/35 to-lapis-deep/80 border-2 border-double border-gold-base/45 rounded-lg p-6 sm:p-8 md:p-10 shadow-xl backdrop-blur-sm">
          {/* Subtle corners */}
          <div className="corner-ornament ornament-tl" />
          <div className="corner-ornament ornament-tr" />
          <div className="corner-ornament ornament-bl" />
          <div className="corner-ornament ornament-br" />

          {/* Opening Quote SVG Mark */}
          <span
            aria-hidden="true"
            className="notranslate absolute -top-4 start-6 text-gold-base/25 text-7xl font-serif select-none leading-none"
          >
            “
          </span>

          <blockquote className="text-stone-200 font-serif text-base sm:text-lg md:text-xl leading-relaxed italic relative z-10 px-4 sm:px-6">
            &ldquo;This record preserves the noble heritage, spiritual legacy, and
            historical migrations of the Syed family of Faridpur. Tracing their
            roots to the Ahl al-Bayt (
            <span
              className="notranslate font-urdu not-italic text-gold-light text-lg sm:text-xl font-bold px-1"
              dir="rtl"
            >
              آلِ بیت
            </span>
            ), the descendants of this lineage have served as jurists, saints,
            and defenders of justice across centuries.&rdquo;
          </blockquote>

          {/* Closing Quote SVG Mark */}
          <span
            aria-hidden="true"
            className="notranslate absolute -bottom-14 end-6 text-gold-base/25 text-7xl font-serif select-none leading-none"
          >
            ”
          </span>
        </div>

        {/* Interactive Scroll Down Prompt */}
        <div className="mt-12 animate-bounce">
          <a
            href="#history-narrative"
            className="flex flex-col items-center text-xs tracking-widest text-gold-base/80 hover:text-gold-light transition-colors duration-300 font-sans"
          >
            <span>DISCOVER THE HISTORY</span>
            <svg
              aria-hidden="true"
              className="w-4 h-4 mt-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
export default Hero;
