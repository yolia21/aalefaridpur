import React from "react";
import Image from "next/image";
import { BookMarked } from "lucide-react";
import Hero from "../components/Hero";
import Narrative from "../components/Narrative";
import MigrationMap from "../components/MigrationMap";
import LineageTree from "../components/LineageTree";
import LanguageSwitcher from "../components/LanguageSwitcher";
import IslamicDivider from "../components/IslamicDivider";
import { primarySources } from "../data/historicalData";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col font-sans bg-cream-light min-h-full">
      {/* Premium Header / Navigation */}
      <header className="sticky top-0 z-50 bg-lapis-deep/95 border-b border-gold-base/30 backdrop-blur-md px-4 sm:px-6 lg:px-8 py-4 shadow-md transition-all duration-300">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <span className="notranslate w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-cream-light p-0.5 ring-1 ring-gold-base/80 shadow-md flex items-center justify-center overflow-hidden shrink-0 select-none">
              <Image
                src="/logo.png"
                alt="Aal-e-Faridpur Logo"
                width={44}
                height={44}
                priority
                className="w-full h-full object-contain"
              />
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-sm sm:text-base font-bold text-gold-light tracking-wide leading-none">
                The Faridpur Syeds
              </span>
              <span className="text-[9px] text-stone-400 font-sans tracking-widest uppercase mt-0.5 leading-none">
                Historical Archive
              </span>
            </div>
          </a>

          {/* Navigation Links & Language Switcher */}
          <div className="flex items-center gap-3 sm:gap-5">
            <nav className="flex items-center gap-3 sm:gap-6">
              <a
                href="#history-narrative"
                className="text-xs sm:text-sm text-stone-300 hover:text-gold-light transition-colors font-medium tracking-wide uppercase"
              >
                Chronicles
              </a>
              <a
                href="#migration-timeline"
                className="text-xs sm:text-sm text-stone-300 hover:text-gold-light transition-colors font-medium tracking-wide uppercase"
              >
                Timeline
              </a>
              <a
                href="#lineage-tree"
                className="text-xs sm:text-sm text-stone-300 hover:text-gold-light transition-colors font-medium tracking-wide uppercase"
              >
                Shajara
              </a>
              <a
                href="#archival-sources"
                className="hidden md:inline text-xs sm:text-sm text-stone-300 hover:text-gold-light transition-colors font-medium tracking-wide uppercase"
              >
                Sources
              </a>
            </nav>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Main Core Sections */}
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <Hero />

        {/* Narrative Eras Section */}
        <Narrative />

        {/* Interactive Migration Timeline Map Section */}
        <MigrationMap />

        {/* Lineage Tree Section */}
        <LineageTree />

        {/* Primary Sources & References Section */}
        <section
          id="archival-sources"
          className="relative bg-gradient-to-b from-lapis-base via-[#0C2630] to-lapis-base text-cream-light py-16 px-4 sm:px-6 lg:px-8 border-t-2 border-gold-base/35 overflow-hidden"
        >
          {/* Subtle Girih Pattern */}
          <div
            aria-hidden="true"
            className="notranslate absolute inset-0 girih-pattern opacity-[0.04] pointer-events-none"
          />

          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-emerald-deep/75 border border-gold-base/40 text-gold-light mb-3">
                <BookMarked className="w-3.5 h-3.5 text-gold-base" />
                <span className="text-[11px] font-sans font-semibold tracking-widest uppercase">
                  Archival Bibliography
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-gold-light font-bold tracking-tight">
                Primary Sources &amp; References
              </h2>
              <span
                className="notranslate font-urdu text-xl text-gold-base block mt-1.5"
                dir="rtl"
              >
                حوالہ جات
              </span>
              <IslamicDivider variant="dark" className="my-3" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {primarySources.map((source, index) => (
                <div
                  key={source.id}
                  className="relative rounded-lg border border-gold-base/30 bg-lapis-deep/75 p-5 shadow-md hover:border-gold-base/65 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full border border-gold-base/60 bg-emerald-deep text-gold-light font-mono text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-sm sm:text-base font-bold text-gold-light italic leading-snug">
                        {source.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-200 font-sans mt-1">
                        {source.author}
                      </p>
                      <p className="text-[11px] text-stone-400 font-sans mt-0.5">
                        {source.publication}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Premium Heritage Footer */}
      <footer className="bg-lapis-deep text-cream-light py-12 lg:py-16 px-4 sm:px-6 lg:px-8 border-t border-gold-base/30 relative overflow-hidden">
        {/* Background girih lattice */}
        <div
          aria-hidden="true"
          className="notranslate absolute inset-0 girih-pattern opacity-[0.03] pointer-events-none"
        />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          {/* Footer Heritage Crest Logo */}
          <div className="notranslate mb-6 w-20 h-20 rounded-full bg-cream-light p-1.5 ring-2 ring-gold-base/65 shadow-xl flex items-center justify-center overflow-hidden select-none">
            <Image
              src="/logo.png"
              alt="Aal-e-Faridpur Logo"
              width={80}
              height={80}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Islamic calligraphic blessing */}
          <div
            className="notranslate mb-5 text-lg sm:text-xl text-gold-base font-semibold tracking-wider text-center select-none flex flex-wrap items-center justify-center gap-3"
            dir="rtl"
          >
            <span className="font-amiri text-xl sm:text-2xl">
              سَلَامٌ عَلَىٰ آلِ يَاسِينَ
            </span>
            <span className="text-gold-light/60">۞</span>
            <span className="font-urdu text-lg sm:text-xl text-gold-light">
              آلِ بیتِ رسول ﷺ
            </span>
          </div>

          <IslamicDivider variant="dark" className="mb-6" />

          <p className="text-center font-serif text-xs sm:text-sm text-stone-300 max-w-2xl leading-relaxed italic mb-8">
            &ldquo;Dedicated to the preservation of the sacred memory of our
            ancestors, their geographical struggles, and spiritual achievements.
            May their legacy of scholarship, legal authority, and civic service
            continue to guide future generations.&rdquo;
          </p>

          <div className="text-center font-sans text-[10px] text-stone-500 tracking-wider uppercase space-y-2">
            <div>
              &copy; {new Date().getFullYear()} The Faridpur Syeds Heritage
              Archive. All Rights Reserved.
            </div>
            <div>
              Statically Compiled &bull; Zero External Tracking &bull; Offline
              Capable
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
