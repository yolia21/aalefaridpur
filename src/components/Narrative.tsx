import React from "react";
import { narrativesData } from "../data/historicalData";
import { ImagePlaceholder } from "./ImagePlaceholder";
import IslamicDivider from "./IslamicDivider";

const eraImageMap: Record<string, string> = {
  "era-1": "/madinah-art.jpg",
  "era-2": "/delhi-court.jpg",
  "era-3": "/farman-shahi.jpg",
  "era-4": "/rebellion-1857.jpg"
};

export const Narrative: React.FC = () => {
  return (
    <section
      id="history-narrative"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-cream-light parchment-texture overflow-hidden"
    >
      {/* Subtle Islamic Geometric Girih Pattern */}
      <div
        aria-hidden="true"
        className="notranslate absolute inset-0 girih-pattern opacity-[0.04] pointer-events-none"
      />
      {/* Visual background divider */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-cream-dark/25 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-deep/10 border border-emerald-deep/25 text-emerald-deep text-xs font-semibold tracking-widest uppercase mb-3 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-base" />
            Chronicles of Legacy
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-lapis-base font-bold tracking-tight">
            Historical Narratives
          </h2>
          <IslamicDivider variant="light" className="my-4" />
          <p className="mt-3 text-stone-600 max-w-2xl mx-auto text-sm sm:text-base font-light font-sans">
            Journey through the four principal eras that define the theological
            authority, royal status, and brave resistance of the Faridpur Syeds.
          </p>
        </div>

        {/* Alternating Narrative Timeline Entries */}
        <div className="space-y-24 md:space-y-32">
          {narrativesData.map((era, index) => {
            const isEven = index % 2 === 0;
            const imageSrc = eraImageMap[era.id];

            return (
              <div
                key={era.id}
                className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 border-b border-gold-base/20 pb-20 last:border-b-0 last:pb-0 ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content Side */}
                <div className="w-full lg:w-1/2 flex flex-col justify-start">
                  {/* Period Tag & Nastaliq Urdu Heading */}
                  <div className="flex flex-wrap items-center justify-between lg:justify-start lg:gap-5 mb-3">
                    <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-gold-light border border-gold-base/50 rounded bg-emerald-deep shadow-sm font-sans uppercase">
                      {era.period}
                    </span>
                    <span
                      className="notranslate font-urdu text-lg sm:text-xl text-emerald-deep font-semibold"
                      dir="rtl"
                    >
                      {era.urduTitle}
                    </span>
                  </div>

                  {/* Era Title */}
                  <h3 className="font-serif text-2xl sm:text-3xl text-lapis-base font-bold leading-tight mb-2">
                    {era.title}
                  </h3>
                  <h4 className="font-sans text-stone-500 font-normal text-sm sm:text-base italic mb-6">
                    {era.subtitle}
                  </h4>

                  {/* Body Content */}
                  <div className="space-y-4 text-stone-700 font-sans text-sm sm:text-base font-light leading-relaxed">
                    {era.content.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {/* Key Figures Tag Grid */}
                  <div className="mt-8 border-t border-gold-base/20 pt-6">
                    <h5 className="font-sans text-xs tracking-wider text-emerald-deep uppercase font-semibold mb-3">
                      Key Linchpins &amp; Figures:
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {era.keyFigures.map((figure, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center px-3 py-1 rounded bg-emerald-deep/8 border border-emerald-deep/20 text-lapis-base text-xs font-medium font-sans"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-base me-2" />
                          {figure}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Illuminated Mughal Manuscript Frame Side */}
                <div className="w-full lg:w-1/2 relative group">
                  {/* Soft emerald & gold aura behind the manuscript frame */}
                  <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-deep/15 via-gold-base/15 to-gold-light/25 rounded-xl blur opacity-45 group-hover:opacity-80 transition-all duration-500 pointer-events-none" />

                  {/* Illuminated Double-Bordered Manuscript Container */}
                  <div className="relative border-4 border-double border-gold-base/55 rounded-lg p-2 bg-cream-light transition-all duration-500 group-hover:border-gold-base shadow-lg w-full">
                    {imageSrc ? (
                      <div className="relative overflow-hidden border border-gold-base/35 rounded-md bg-cream-base/65 p-4 sm:p-5 flex flex-col justify-between transition-all duration-500 hover:border-gold-base/75 shadow-inner">
                        {/* Heritage Corner Ornaments */}
                        <div className="corner-ornament ornament-tl" />
                        <div className="corner-ornament ornament-tr" />
                        <div className="corner-ornament ornament-bl" />
                        <div className="corner-ornament ornament-br" />

                        {/* Subtle Pointed Mughal Arch Finial Accent */}
                        <div
                          aria-hidden="true"
                          className="notranslate flex justify-center mb-2"
                        >
                          <svg
                            viewBox="0 0 120 16"
                            className="w-28 h-4 text-gold-base/70"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M4 14 Q36 14 60 2 Q84 14 116 14"
                              stroke="currentColor"
                              strokeWidth="1.2"
                            />
                            <circle cx="60" cy="4" r="2.2" fill="#0F3D2E" stroke="currentColor" strokeWidth="0.9" />
                          </svg>
                        </div>

                        {/* Mughal Arch Top Silhouette Frame */}
                        <div className="overflow-hidden mughal-arch-top rounded-b-sm border border-gold-base/40 mb-3 flex justify-center bg-cream-light p-1.5 shadow-sm">
                          <img
                            src={imageSrc}
                            alt={era.title}
                            className="w-full h-auto object-contain max-h-[300px] mx-auto mughal-arch-top transition-transform duration-700 group-hover:scale-[1.02]"
                          />
                        </div>

                        <div className="relative z-10 border-t border-gold-base/25 pt-3">
                          <p className="text-xs text-stone-600 text-center font-sans font-light leading-relaxed">
                            {era.placeholderCaption}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <ImagePlaceholder
                        text={era.placeholderText}
                        caption={era.placeholderCaption}
                        className="w-full"
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Narrative;
