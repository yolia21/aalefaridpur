"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { migrationSteps } from "../data/historicalData";
import IslamicDivider from "./IslamicDivider";

const MapWrapper = dynamic(() => import("./MapWrapper"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full min-h-[400px] lg:min-h-[500px] flex items-center justify-center bg-[#FAF6EE] text-[#0D233A] font-sans text-xs border border-[#C5A059]/20 rounded-md">
      Loading Interactive Map...
    </div>
  )
});

export const MigrationMap: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <section
      id="migration-timeline"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-lapis-deep text-cream-light border-y-2 border-gold-base/35"
    >
      {/* Subtle Islamic Geometric Girih Overlay */}
      <div
        aria-hidden="true"
        className="notranslate absolute inset-0 girih-pattern opacity-[0.04] pointer-events-none"
      />
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold-base to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-deep/80 border border-gold-base/40 text-gold-light text-xs font-semibold tracking-widest uppercase mb-3 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-light" />
            Geographical Journey
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gold-light font-bold tracking-tight">
            Interactive Migration Timeline
          </h2>
          <span
            className="notranslate font-urdu text-xl sm:text-2xl text-gold-base block mt-2"
            dir="rtl"
          >
            تاریخی ہجرت کا نقشہ
          </span>
          <IslamicDivider variant="dark" className="my-4" />
          <p className="mt-3 text-stone-300 max-w-2xl mx-auto text-sm sm:text-base font-light font-sans">
            Track the generations-long movement of the Faridpur Syeds, starting
            from the Islamic heartlands of Madinah, moving east, and
            establishing their Bihar estate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Vertical Timeline Block (7 columns on desktop) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-serif text-lg tracking-widest text-gold-light uppercase mb-6 border-b border-gold-base/25 pb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rotate-45 bg-emerald-base border border-gold-light" />
              Timeline Nodes
            </h3>

            <div className="relative ps-6 border-s-2 border-gold-base/25 ms-3 py-2 space-y-6">
              {migrationSteps.map((step) => {
                const isActive = activeStep === step.step;
                return (
                  <div
                    key={step.step}
                    className={`relative cursor-pointer group transition-all duration-300 ${
                      isActive ? "scale-[1.01]" : ""
                    }`}
                    onClick={() => setActiveStep(step.step)}
                  >
                    {/* Node Bullet */}
                    <div
                      className={`absolute -start-[33px] top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-emerald-base border-gold-light text-gold-light scale-110 shadow-lg ring-2 ring-gold-base/30"
                          : "bg-lapis-deep border-gold-base/45 text-gold-base/80 group-hover:border-gold-base group-hover:text-gold-light"
                      }`}
                    >
                      <span className="font-mono text-[11px] font-semibold">
                        {step.step}
                      </span>
                    </div>

                    {/* Timeline Card */}
                    <div
                      className={`border rounded-lg p-5 transition-all duration-500 ${
                        isActive
                          ? "bg-gradient-to-br from-emerald-deep/75 via-lapis-medium to-lapis-base border-gold-base/75 shadow-lg shadow-gold-base/10"
                          : "bg-lapis-deep/55 border-gold-base/15 group-hover:border-gold-base/40 group-hover:bg-lapis-medium/25"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <h4
                          className={`font-serif text-lg font-bold transition-colors ${
                            isActive
                              ? "text-gold-light"
                              : "text-stone-300 group-hover:text-cream-light"
                          }`}
                        >
                          {step.location}
                        </h4>
                        <span
                          className={`notranslate font-urdu text-sm sm:text-base font-semibold transition-colors ${
                            isActive
                              ? "text-gold-light"
                              : "text-gold-base/55 group-hover:text-gold-base/85"
                          }`}
                          dir="rtl"
                        >
                          {step.arabicName}
                        </span>
                      </div>

                      <p className="text-xs uppercase font-sans tracking-widest text-gold-light/80 mb-2 font-medium">
                        {step.title}
                      </p>

                      <p
                        className={`text-sm font-sans font-light leading-relaxed transition-colors ${
                          isActive
                            ? "text-cream-light"
                            : "text-stone-400 group-hover:text-stone-300"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Vintage Map Plotter Block (5 columns on desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start flex flex-col justify-start">
            <h3 className="font-serif text-lg tracking-widest text-gold-light uppercase mb-6 border-b border-gold-base/25 pb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rotate-45 bg-emerald-base border border-gold-light" />
              Vintage Map Plotter
            </h3>

            {/* Vintage Stylized Map Container */}
            <div className="relative border-4 border-double border-gold-base/45 bg-cream-base rounded-md p-4 flex flex-col text-stone-900 shadow-xl overflow-hidden aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
              {/* Parchment texture overlay inside map */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(250,246,238,0.4),rgba(245,240,228,0.9))] parchment-texture pointer-events-none" />

              {/* Map grid lines */}
              <div
                className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #9C7A3C 1px, transparent 1px), linear-gradient(to bottom, #9C7A3C 1px, transparent 1px)",
                  backgroundSize: "30px 30px"
                }}
              />

              {/* Gold Ornaments */}
              <div className="corner-ornament ornament-tl border-gold-dark" />
              <div className="corner-ornament ornament-tr border-gold-dark" />
              <div className="corner-ornament ornament-bl border-gold-dark" />
              <div className="corner-ornament ornament-br border-gold-dark" />

              {/* Map Header details */}
              <div className="relative z-10 border-b border-gold-base/25 pb-2 mb-4 flex justify-between items-center text-[10px] tracking-wider text-emerald-deep font-sans font-bold uppercase">
                <span>Tabula Migrationis</span>
                <span>Subcontinent &amp; Middle East</span>
              </div>

              {/* Interactive Dynamic Leaflet Map Drawer */}
              <div className="relative flex-1 border border-gold-base/25 rounded overflow-hidden min-h-[300px] z-10">
                <MapWrapper
                  activeStep={activeStep}
                  onSelectWaypoint={(step) => setActiveStep(step)}
                />
              </div>

              {/* Map Footer Metadata Block */}
              <div className="relative z-10 border-t border-gold-base/25 pt-3 mt-4 text-center">
                <span className="font-serif text-[11px] font-bold text-emerald-deep uppercase block mb-1">
                  Geographic Key &amp; Map Coordinates
                </span>
                <p className="text-[10px] text-stone-600 font-sans leading-relaxed px-4">
                  Showing step {activeStep} node:{" "}
                  <span className="font-semibold text-lapis-base">
                    {migrationSteps[activeStep - 1]?.location}
                  </span>
                  , tracking the route and spiritual legacy on an interactive
                  geographical tile layer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default MigrationMap;
