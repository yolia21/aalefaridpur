"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  X,
  ChevronDown,
  ChevronRight,
  GitBranch,
  Calendar,
  BookOpen,
  Heart
} from "lucide-react";
import {
  shajaraTrunk,
  ShajaraBranchNode,
  ShajaraTrunkNode
} from "../data/historicalData";
import IslamicDivider from "./IslamicDivider";

/** Key illuminated nodes: Imams of Ahl al-Bayt (Gens 1-4) & spiritual/historical linchpins */
const ILLUMINATED_IDS = new Set([
  "gen-1-imam-ali",
  "gen-2-imam-hussein",
  "gen-3-imam-zain-ul-abidin",
  "gen-4-imam-baqir",
  "gen-17-uthman-sher-sawaar",
  "gen-18-yusuf-burqa-posh",
  "gen-21-abdul-raheem-mufti",
  "gen-24-muhammad-farid",
  "gen-26-muhammad-dawood",
  "gen-34-muhammad-ishaq",
  "gen-38-haji-shubrati"
]);

interface SelectedBio {
  id: string;
  name: string;
  urduName?: string;
  dates?: string;
  title?: string;
  spouse?: string;
  note?: string;
  context: string;
  details: string;
}

interface SearchEntry {
  id: string;
  name: string;
  urduName?: string;
  dates?: string;
  context: string;
  ancestorExpandIds: string[];
  bio: SelectedBio;
}

/** Flatten all trunk & branch nodes into a searchable index with expand paths */
function buildSearchIndex(trunk: ShajaraTrunkNode[]): SearchEntry[] {
  const entries: SearchEntry[] = [];

  const walkBranch = (
    node: ShajaraBranchNode,
    trunkNode: ShajaraTrunkNode,
    expandPath: string[],
    parentContext: string
  ) => {
    const context = node.subGroupLabel
      ? `${node.subGroupLabel} · ${parentContext}`
      : parentContext;

    entries.push({
      id: node.id,
      name: node.name,
      urduName: node.urduName,
      dates: node.dates,
      context,
      ancestorExpandIds: [...expandPath],
      bio: {
        id: node.id,
        name: node.name,
        urduName: node.urduName,
        dates: node.dates,
        title: node.title,
        spouse: node.spouse,
        note: node.note,
        context,
        details: node.details
      }
    });

    if (node.children && node.children.length > 0) {
      for (const child of node.children) {
        walkBranch(
          child,
          trunkNode,
          [...expandPath, node.id],
          `Descendant of ${node.name}`
        );
      }
    }
  };

  for (const trunkNode of trunk) {
    const context = `Generation ${trunkNode.generation} · Direct Trunk`;
    entries.push({
      id: trunkNode.id,
      name: trunkNode.name,
      urduName: trunkNode.urduName,
      dates: trunkNode.dates,
      context,
      ancestorExpandIds: [],
      bio: {
        id: trunkNode.id,
        name: trunkNode.name,
        urduName: trunkNode.urduName,
        dates: trunkNode.dates,
        title: trunkNode.title,
        context,
        details: trunkNode.details
      }
    });

    if (trunkNode.branches && trunkNode.branches.length > 0) {
      for (const branch of trunkNode.branches) {
        walkBranch(
          branch,
          trunkNode,
          [trunkNode.id],
          `Branch of ${trunkNode.name}`
        );
      }
    }
  }

  return entries;
}

export const LineageTree: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "gen-38-haji-shubrati": true
  });
  const [selectedBio, setSelectedBio] = useState<SelectedBio | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const searchIndex = useMemo(() => buildSearchIndex(shajaraTrunk), []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter((entry) => {
        const engMatch = entry.name.toLowerCase().includes(q);
        const urduMatch = entry.urduName
          ? entry.urduName.toLowerCase().includes(q)
          : false;
        const titleMatch = entry.bio.title
          ? entry.bio.title.toLowerCase().includes(q)
          : false;
        return engMatch || urduMatch || titleMatch;
      })
      .slice(0, 12);
  }, [searchQuery, searchIndex]);

  // Close drawer cleanly on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedBio(null);
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectBio = (bio: SelectedBio) => {
    setSelectedBio(bio);
    setHighlightedId(bio.id);
  };

  const handleCloseDrawer = () => {
    setSelectedBio(null);
    setHighlightedId(null);
  };

  const handleJumpToAncestor = (entry: SearchEntry) => {
    if (entry.ancestorExpandIds.length > 0) {
      setExpandedIds((prev) => {
        const next = { ...prev };
        for (const id of entry.ancestorExpandIds) {
          next[id] = true;
        }
        return next;
      });
    }

    setSearchQuery("");
    setIsSearchOpen(false);
    setSelectedBio(entry.bio);
    setHighlightedId(entry.id);

    setTimeout(() => {
      const el = document.getElementById(`shajara-node-${entry.id}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  };

  const renderBranchNode = (
    node: ShajaraBranchNode,
    parentContext: string,
    depth: number
  ) => {
    const hasChildren = !!(node.children && node.children.length > 0);
    const isExpanded = !!expandedIds[node.id];
    const isSelected = selectedBio?.id === node.id;
    const isHighlighted = highlightedId === node.id;

    const context = node.subGroupLabel
      ? `${node.subGroupLabel} · ${parentContext}`
      : parentContext;

    const bio: SelectedBio = {
      id: node.id,
      name: node.name,
      urduName: node.urduName,
      dates: node.dates,
      title: node.title,
      spouse: node.spouse,
      note: node.note,
      context,
      details: node.details
    };

    return (
      <div key={node.id} className="relative ps-5 sm:ps-6">
        {/* Branch connector lines */}
        <div className="absolute start-0 top-0 bottom-0 w-px bg-gold-base/35" />
        <div className="absolute start-0 top-6 w-5 sm:w-6 h-px bg-gold-base/45" />

        <div
          id={`shajara-node-${node.id}`}
          className={`relative rounded-lg border p-3.5 transition-all duration-300 ${
            isSelected || isHighlighted
              ? "bg-emerald-deep text-cream-light border-gold-base shadow-md ring-2 ring-gold-base/45"
              : "bg-cream-light/95 border-gold-base/30 text-stone-800 hover:border-emerald-base/60 hover:shadow-sm"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={() => handleSelectBio(bio)}
              className="flex-1 text-start focus:outline-none group"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span
                  className={`font-serif text-sm sm:text-base font-bold transition-colors ${
                    isSelected || isHighlighted
                      ? "text-gold-light"
                      : "text-lapis-base group-hover:text-emerald-deep"
                  }`}
                >
                  {node.name}
                </span>
                {node.dates && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                      isSelected || isHighlighted
                        ? "border-gold-base/45 text-gold-light bg-lapis-deep/60"
                        : "border-emerald-deep/25 text-emerald-deep bg-emerald-deep/5"
                    }`}
                  >
                    {node.dates}
                  </span>
                )}
                {node.note && (
                  <span
                    className={`text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded font-sans font-semibold ${
                      isSelected || isHighlighted
                        ? "bg-gold-base/25 text-gold-light"
                        : "bg-cream-base text-gold-dark border border-gold-base/30"
                    }`}
                  >
                    {node.note}
                  </span>
                )}
              </div>

              {node.urduName && (
                <span
                  className={`notranslate font-urdu text-sm sm:text-base block mt-0.5 ${
                    isSelected || isHighlighted
                      ? "text-gold-light"
                      : "text-emerald-deep"
                  }`}
                  dir="rtl"
                >
                  {node.urduName}
                </span>
              )}

              {node.title && (
                <span
                  className={`text-[11px] font-sans block mt-0.5 ${
                    isSelected || isHighlighted
                      ? "text-stone-200"
                      : "text-stone-600"
                  }`}
                >
                  {node.title}
                </span>
              )}

              {node.spouse && (
                <span
                  className={`text-[10px] font-sans italic block mt-0.5 ${
                    isSelected || isHighlighted
                      ? "text-stone-300/90"
                      : "text-stone-500"
                  }`}
                >
                  m. {node.spouse}
                </span>
              )}
            </button>

            {hasChildren && (
              <button
                type="button"
                onClick={() => toggleExpand(node.id)}
                aria-expanded={isExpanded}
                className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-[10px] font-sans font-semibold uppercase tracking-wider border transition-colors ${
                  isSelected || isHighlighted
                    ? "border-gold-base/55 text-gold-light hover:bg-emerald-base"
                    : "border-emerald-deep/35 text-emerald-deep bg-cream-base hover:bg-emerald-deep hover:text-gold-light"
                }`}
              >
                {isExpanded ? (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Hide</span>
                  </>
                ) : (
                  <>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span>{node.children!.length} Desc.</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Nested Children */}
        {hasChildren && isExpanded && (
          <div className="mt-3 space-y-3">
            {node.children!.map((child) =>
              renderBranchNode(child, `Descendant of ${node.name}`, depth + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      id="lineage-tree"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-cream-light parchment-texture overflow-hidden"
    >
      {/* Subtle Islamic Geometric Girih Overlay */}
      <div
        aria-hidden="true"
        className="notranslate absolute inset-0 girih-pattern opacity-[0.04] pointer-events-none"
      />
      {/* Visual background divider */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-lapis-deep/10 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-deep/10 border border-emerald-deep/25 text-emerald-deep text-xs font-semibold tracking-widest uppercase mb-3 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-base" />
            Ancestral Unbroken Chain
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-lapis-base font-bold tracking-tight">
            The Continuous Lineage Tree
          </h2>
          <span
            className="notranslate font-urdu text-xl sm:text-2xl text-emerald-deep block mt-2"
            dir="rtl"
          >
            خاندانی شجرہ نسب
          </span>
          <IslamicDivider variant="light" className="my-4" />
          <p className="mt-3 text-stone-600 max-w-2xl mx-auto text-sm sm:text-base font-light font-sans">
            A single unbroken 34-generation trunk from Imam Ali &amp; Bibi Fatima
            al-Zahra to Syed Muhammad Ishaq Faridpuri, continuing through the
            historical patriarchs and deceased branches of Faridpur and Patna
            City. Click any ancestor to inspect their biography.
          </p>
        </div>

        {/* Ancestor Search Bar */}
        <div className="relative max-w-xl mx-auto mb-14 z-30">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-emerald-deep absolute start-4 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              placeholder="Search ancestor by English or Urdu name (e.g., Dawood, Shubrati, مکی)..."
              aria-label="Search ancestor in Shajara"
              className="w-full ps-11 pe-10 py-3.5 rounded-lg bg-cream-light border-2 border-gold-base/45 focus:border-emerald-base focus:outline-none text-sm text-stone-900 placeholder:text-stone-400 shadow-sm font-sans transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setIsSearchOpen(false);
                }}
                aria-label="Clear search"
                className="absolute end-3 p-1 text-stone-400 hover:text-lapis-base transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Search Dropdown Results */}
          {isSearchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute inset-x-0 mt-2 bg-cream-light border border-gold-base/55 rounded-lg shadow-xl overflow-hidden max-h-80 overflow-y-auto">
              {searchResults.length > 0 ? (
                <ul className="divide-y divide-cream-dark/60">
                  {searchResults.map((entry) => (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => handleJumpToAncestor(entry)}
                        className="w-full px-4 py-3 text-start hover:bg-cream-base transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="font-serif text-sm font-bold text-lapis-base truncate">
                            {entry.name}
                          </div>
                          <div className="text-[11px] text-stone-500 font-sans truncate">
                            {entry.context}
                            {entry.dates ? ` · ${entry.dates}` : ""}
                          </div>
                        </div>
                        {entry.urduName && (
                          <span
                            className="notranslate font-urdu text-sm text-emerald-deep shrink-0"
                            dir="rtl"
                          >
                            {entry.urduName}
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-5 text-center text-xs text-stone-500 font-sans">
                  No historical ancestor found matching &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Single Continuous Vertical Lineage Chain with Side Era Labels */}
        <div className="relative">
          {shajaraTrunk.map((node, idx) => {
            const isLast = idx === shajaraTrunk.length - 1;
            const isSelected = selectedBio?.id === node.id;
            const isHighlighted = highlightedId === node.id;
            const isIlluminated = ILLUMINATED_IDS.has(node.id);
            const hasBranches = !!(node.branches && node.branches.length > 0);
            const isBranchExpanded = !!expandedIds[node.id];

            const bio: SelectedBio = {
              id: node.id,
              name: node.name,
              urduName: node.urduName,
              dates: node.dates,
              title: node.title,
              context: `Generation ${node.generation} · Direct Trunk`,
              details: node.details
            };

            const groupedBranches = groupBranchesBySubGroup(node.branches);

            return (
              <div key={node.id} className="relative">
                {/* Mobile Era Divider (only shown below lg) */}
                {node.eraStart && (
                  <div className="lg:hidden mb-4 mt-8 first:mt-0 flex items-center gap-3">
                    <div className="h-px bg-gold-base/45 flex-1" />
                    <div className="px-4 py-2 rounded-lg bg-gradient-to-r from-lapis-deep via-emerald-deep to-lapis-deep border border-gold-base/55 text-center shadow-md">
                      <span className="font-serif text-xs font-bold text-gold-light block leading-tight">
                        {node.eraStart.label}
                      </span>
                      <span
                        className="notranslate font-urdu text-sm text-gold-base block mt-0.5"
                        dir="rtl"
                      >
                        {node.eraStart.urduLabel}
                      </span>
                    </div>
                    <div className="h-px bg-gold-base/45 flex-1" />
                  </div>
                )}

                {/* Main Row: Side Era Label Column (Desktop) + Ornate Double-Gold Stem & Node */}
                <div className="flex flex-col lg:flex-row lg:items-start">
                  {/* Side Era Label Column (Desktop — mirrors cleanly in RTL) */}
                  <div className="hidden lg:flex lg:w-64 lg:shrink-0 lg:pe-8 lg:justify-end lg:pt-2">
                    {node.eraStart && (
                      <div className="relative text-end border-e-2 border-emerald-base/70 pe-4 py-1.5 max-w-[235px]">
                        <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-emerald-deep block">
                          {node.eraStart.period}
                        </span>
                        <h3 className="font-serif text-sm font-bold text-lapis-base leading-snug mt-0.5">
                          {node.eraStart.label}
                        </h3>
                        <span
                          className="notranslate font-urdu text-sm text-gold-dark block mt-1"
                          dir="rtl"
                        >
                          {node.eraStart.urduLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Spine & Node Column */}
                  <div className="relative flex-1 ps-9 sm:ps-12 pb-6">
                    {/* Ornate Continuous Double-Gold Vertical Stem */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="notranslate absolute start-[11px] sm:start-[15px] top-6 bottom-0 w-[5px] border-x border-gold-base/75 bg-gold-light/20 pointer-events-none"
                      />
                    )}
                    {idx > 0 && (
                      <div
                        aria-hidden="true"
                        className="notranslate absolute start-[11px] sm:start-[15px] top-0 h-6 w-[5px] border-x border-gold-base/75 bg-gold-light/20 pointer-events-none"
                      />
                    )}

                    {/* Emerald-and-Gold Star / Diamond Generation Node */}
                    {isIlluminated ? (
                      <div
                        aria-hidden="true"
                        className={`notranslate absolute start-[3px] sm:start-[7px] top-3.5 w-5 h-5 flex items-center justify-center z-10 transition-transform duration-300 ${
                          isSelected || isHighlighted ? "scale-125" : ""
                        }`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="w-5 h-5 drop-shadow-sm"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            x="5"
                            y="5"
                            width="14"
                            height="14"
                            fill="#0F3D2E"
                            stroke="#C5A059"
                            strokeWidth="1.5"
                          />
                          <rect
                            x="5"
                            y="5"
                            width="14"
                            height="14"
                            transform="rotate(45 12 12)"
                            fill="#14533C"
                            stroke="#E2C374"
                            strokeWidth="1.5"
                          />
                          <circle cx="12" cy="12" r="2.2" fill="#E2C374" />
                        </svg>
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className={`notranslate absolute start-[6px] sm:start-[10px] top-4 w-3.5 h-3.5 rotate-45 border-2 flex items-center justify-center z-10 transition-all duration-300 ${
                          isSelected || isHighlighted
                            ? "bg-gold-base border-emerald-deep scale-125 shadow"
                            : "bg-emerald-deep border-gold-base"
                        }`}
                      >
                        <div className="w-1 h-1 rounded-full bg-gold-light" />
                      </div>
                    )}

                    {/* Trunk Person Card */}
                    <div
                      id={`shajara-node-${node.id}`}
                      onClick={() => handleSelectBio(bio)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSelectBio(bio);
                        }
                      }}
                      className={`relative cursor-pointer rounded-lg px-4 sm:px-5 py-3.5 transition-all duration-300 ${
                        isSelected || isHighlighted
                          ? "bg-gradient-to-br from-emerald-deep via-lapis-base to-lapis-deep text-cream-light border-2 border-gold-base shadow-lg ring-2 ring-gold-base/45"
                          : isIlluminated
                          ? "bg-gradient-to-br from-cream-light via-cream-light to-emerald-deep/[0.06] border-2 border-emerald-base/55 ring-1 ring-gold-base/40 text-stone-800 hover:border-gold-base shadow-sm hover:shadow-md"
                          : "bg-cream-light border border-gold-base/35 text-stone-800 hover:border-emerald-base/60 hover:shadow-md"
                      }`}
                    >
                      {/* Subtle Corner Filigree on Trunk Cards */}
                      <div
                        aria-hidden="true"
                        className={`notranslate corner-ornament ornament-tl ${
                          isIlluminated || isSelected ? "opacity-90" : "opacity-35"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className={`notranslate corner-ornament ornament-tr ${
                          isIlluminated || isSelected ? "opacity-90" : "opacity-35"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className={`notranslate corner-ornament ornament-bl ${
                          isIlluminated || isSelected ? "opacity-90" : "opacity-35"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className={`notranslate corner-ornament ornament-br ${
                          isIlluminated || isSelected ? "opacity-90" : "opacity-35"
                        }`}
                      />

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                              isSelected || isHighlighted
                                ? "bg-gold-base text-lapis-deep"
                                : isIlluminated
                                ? "bg-emerald-deep text-gold-light border border-gold-base/40"
                                : "bg-lapis-base/10 text-lapis-base"
                            }`}
                          >
                            Gen {node.generation}
                          </span>
                          <h4
                            className={`font-serif text-base sm:text-lg font-bold leading-snug ${
                              isSelected || isHighlighted
                                ? "text-gold-light"
                                : isIlluminated
                                ? "text-emerald-deep"
                                : "text-lapis-base"
                            }`}
                          >
                            {node.name}
                          </h4>
                          {node.dates && (
                            <span
                              className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
                                isSelected || isHighlighted
                                  ? "border-gold-base/45 text-gold-light bg-lapis-deep/60"
                                  : "border-emerald-deep/25 text-emerald-deep bg-emerald-deep/5"
                              }`}
                            >
                              {node.dates}
                            </span>
                          )}
                        </div>

                        {node.urduName && (
                          <span
                            className={`notranslate font-urdu text-sm sm:text-base font-semibold shrink-0 ${
                              isSelected || isHighlighted
                                ? "text-gold-light"
                                : "text-emerald-deep"
                            }`}
                            dir="rtl"
                          >
                            {node.urduName}
                          </span>
                        )}
                      </div>

                      {node.title && (
                        <p
                          className={`text-xs font-sans mt-1 ${
                            isSelected || isHighlighted
                              ? "text-stone-200"
                              : "text-stone-600"
                          }`}
                        >
                          {node.title}
                        </p>
                      )}
                    </div>

                    {/* Expandable Historical Branches Panel */}
                    {hasBranches && (
                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => toggleExpand(node.id)}
                          aria-expanded={isBranchExpanded}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-emerald-deep/40 bg-cream-base/95 hover:bg-emerald-deep hover:text-gold-light text-emerald-deep text-xs font-sans font-semibold tracking-wide transition-colors shadow-sm"
                        >
                          <GitBranch className="w-3.5 h-3.5 text-gold-base" />
                          <span>
                            {node.branchSectionTitle ||
                              "Expand Historical Branches"}
                          </span>
                          {isBranchExpanded ? (
                            <ChevronDown className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {isBranchExpanded && (
                          <div className="mt-3 rounded-lg border border-gold-base/40 bg-cream-base/65 p-4 sm:p-5 space-y-5 shadow-inner">
                            {groupedBranches.map((group) => (
                              <div
                                key={group.label || "default"}
                                className="space-y-3"
                              >
                                {group.label && (
                                  <div className="flex items-center gap-2 pb-1.5 border-b border-gold-base/30">
                                    <span className="w-2 h-2 rotate-45 bg-emerald-base border border-gold-base" />
                                    <span className="font-serif text-xs sm:text-sm font-bold text-emerald-deep">
                                      {group.label}
                                    </span>
                                  </div>
                                )}
                                <div className="space-y-3">
                                  {group.nodes.map((branchNode) =>
                                    renderBranchNode(
                                      branchNode,
                                      `Branch of ${node.name}`,
                                      1
                                    )
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Archival Privacy Note */}
        <div className="mt-10 text-center">
          <p className="inline-block px-4 py-2 rounded-md border border-emerald-deep/25 bg-cream-base/80 text-[11px] sm:text-xs text-stone-600 font-sans italic">
            In keeping with archival ethics and family privacy, this public
            Shajara concludes with deceased historical generations.
          </p>
        </div>
      </div>

      {/* Illuminated Slide-Over Bio / Details Drawer */}
      {selectedBio && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-lapis-deep/55 backdrop-blur-[2px]"
          onClick={handleCloseDrawer}
          role="dialog"
          aria-modal="true"
          aria-labelledby="bio-drawer-title"
        >
          <div
            className="relative w-full max-w-md bg-gradient-to-b from-lapis-deep via-[#0B2229] to-lapis-deep text-cream-light h-full overflow-y-auto border-s-2 border-gold-base/60 shadow-2xl p-6 sm:p-8 flex flex-col justify-between overflow-x-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle Corner Filigree on Drawer */}
            <div aria-hidden="true" className="notranslate corner-ornament ornament-tl" />
            <div aria-hidden="true" className="notranslate corner-ornament ornament-tr" />
            <div aria-hidden="true" className="notranslate corner-ornament ornament-bl" />
            <div aria-hidden="true" className="notranslate corner-ornament ornament-br" />

            {/* Faint Geometric Rub el Hizb Seal Watermark inside Drawer Background */}
            <div
              aria-hidden="true"
              className="notranslate pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.06]"
            >
              <svg
                viewBox="0 0 240 240"
                className="w-72 h-72 text-gold-light"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
                <circle cx="120" cy="120" r="90" stroke="currentColor" strokeWidth="1.2" />
                <rect x="52" y="52" width="136" height="136" stroke="currentColor" strokeWidth="1.4" />
                <rect
                  x="52"
                  y="52"
                  width="136"
                  height="136"
                  transform="rotate(45 120 120)"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle cx="120" cy="120" r="46" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <div className="relative z-10">
              {/* Drawer Header */}
              <div className="flex items-start justify-between gap-4 border-b border-gold-base/30 pb-5 mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-sans font-semibold uppercase tracking-widest text-gold-light bg-emerald-deep/80 border border-gold-base/35 px-2.5 py-0.5 rounded mb-2">
                    {selectedBio.context}
                  </span>
                  <h3
                    id="bio-drawer-title"
                    className="font-serif text-2xl font-bold text-gold-light leading-snug"
                  >
                    {selectedBio.name}
                  </h3>
                  {selectedBio.urduName && (
                    <span
                      className="notranslate font-urdu text-xl text-gold-base block mt-2"
                      dir="rtl"
                    >
                      {selectedBio.urduName}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  aria-label="Close biography drawer"
                  className="p-2 rounded-md border border-gold-base/35 text-stone-300 hover:text-gold-light hover:border-gold-base transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Structured Metadata Pills */}
              <div className="space-y-3 mb-6">
                {selectedBio.dates && (
                  <div className="flex items-center gap-2.5 text-xs text-stone-200 bg-emerald-deep/45 border border-gold-base/25 rounded-md px-3.5 py-2.5">
                    <Calendar className="w-4 h-4 text-gold-base shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 block">
                        Historical Dates
                      </span>
                      <span className="font-mono font-semibold text-gold-light">
                        {selectedBio.dates}
                      </span>
                    </div>
                  </div>
                )}

                {selectedBio.title && (
                  <div className="flex items-center gap-2.5 text-xs text-stone-200 bg-lapis-base/80 border border-gold-base/25 rounded-md px-3.5 py-2.5">
                    <BookOpen className="w-4 h-4 text-gold-base shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 block">
                        Title / Historical Role
                      </span>
                      <span className="font-medium text-cream-light">
                        {selectedBio.title}
                      </span>
                    </div>
                  </div>
                )}

                {selectedBio.spouse && (
                  <div className="flex items-center gap-2.5 text-xs text-stone-200 bg-lapis-base/80 border border-gold-base/25 rounded-md px-3.5 py-2.5">
                    <Heart className="w-4 h-4 text-gold-base shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 block">
                        Marriage / Alliance
                      </span>
                      <span className="font-medium text-cream-light">
                        {selectedBio.spouse}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Biography Narrative */}
              <div className="relative rounded-lg border-2 border-double border-gold-base/40 bg-lapis-base/65 p-5">
                <div aria-hidden="true" className="notranslate corner-ornament ornament-tl" />
                <div aria-hidden="true" className="notranslate corner-ornament ornament-tr" />
                <div aria-hidden="true" className="notranslate corner-ornament ornament-bl" />
                <div aria-hidden="true" className="notranslate corner-ornament ornament-br" />
                <h4 className="font-serif text-xs uppercase tracking-widest text-gold-light font-bold mb-2">
                  Biographical Record
                </h4>
                <p className="text-sm text-stone-200 font-sans font-light leading-relaxed">
                  {selectedBio.details}
                </p>
              </div>
            </div>

            {/* Footer Action */}
            <div className="relative z-10 mt-8 pt-4 border-t border-gold-base/25 flex items-center justify-between">
              <span className="text-[10px] font-sans uppercase tracking-wider text-stone-400">
                Source: Faridul Ansaab (2026)
              </span>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="px-4 py-2 rounded bg-gold-base text-lapis-deep font-sans text-xs font-bold uppercase tracking-wider hover:bg-gold-light transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/** Helper to preserve order while grouping branches by optional subGroupLabel */
function groupBranchesBySubGroup(
  branches?: ShajaraBranchNode[]
): { label: string | null; nodes: ShajaraBranchNode[] }[] {
  if (!branches || branches.length === 0) return [];
  const groups: { label: string | null; nodes: ShajaraBranchNode[] }[] = [];
  for (const b of branches) {
    const label = b.subGroupLabel ?? null;
    const existing = groups.find((g) => g.label === label);
    if (existing) {
      existing.nodes.push(b);
    } else {
      groups.push({ label, nodes: [b] });
    }
  }
  return groups;
}

export default LineageTree;
