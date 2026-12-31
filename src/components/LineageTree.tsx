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
  /** IDs of expandable containers (trunk node IDs and branch node IDs) that must be opened to reveal this person */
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
    // Expand all parent containers needed to reveal this ancestor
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

    // Wait a tick for expanded branches to mount, then scroll smoothly to node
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
        <div className="absolute start-0 top-0 bottom-0 w-px bg-gold-base/30" />
        <div className="absolute start-0 top-6 w-5 sm:w-6 h-px bg-gold-base/40" />

        <div
          id={`shajara-node-${node.id}`}
          className={`relative rounded-lg border p-3.5 transition-all duration-300 ${
            isSelected || isHighlighted
              ? "bg-lapis-base text-cream-light border-gold-base shadow-md ring-2 ring-gold-base/40"
              : "bg-cream-light/95 border-cream-dark/80 text-stone-800 hover:border-gold-base/70 hover:shadow-sm"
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
                      : "text-lapis-base group-hover:text-lapis-medium"
                  }`}
                >
                  {node.name}
                </span>
                {node.dates && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                      isSelected || isHighlighted
                        ? "border-gold-base/40 text-gold-light/90 bg-lapis-deep/60"
                        : "border-gold-base/25 text-gold-dark bg-cream-base"
                    }`}
                  >
                    {node.dates}
                  </span>
                )}
                {node.note && (
                  <span
                    className={`text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded font-sans font-semibold ${
                      isSelected || isHighlighted
                        ? "bg-gold-base/20 text-gold-light"
                        : "bg-stone-100 text-stone-600 border border-stone-200"
                    }`}
                  >
                    {node.note}
                  </span>
                )}
              </div>

              {node.urduName && (
                <span
                  className={`notranslate font-amiri text-sm block mt-1 ${
                    isSelected || isHighlighted
                      ? "text-gold-base"
                      : "text-gold-dark"
                  }`}
                  dir="rtl"
                >
                  {node.urduName}
                </span>
              )}

              {node.title && (
                <span
                  className={`text-[11px] font-sans block mt-1 ${
                    isSelected || isHighlighted
                      ? "text-stone-300"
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
                    ? "border-gold-base/50 text-gold-light hover:bg-lapis-medium"
                    : "border-gold-base/40 text-lapis-base bg-cream-base hover:bg-gold-base/15"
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
                    <span>
                      {node.children!.length}{" "}
                      {node.children!.length === 1 ? "Desc." : "Desc."}
                    </span>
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
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-cream-light parchment-texture"
    >
      {/* Visual background divider */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-lapis-deep/10 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-gold-dark text-xs sm:text-sm font-semibold tracking-widest uppercase block mb-3 font-sans">
            Ancestral Unbroken Chain
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-lapis-base font-bold tracking-tight">
            The Continuous Lineage Tree
          </h2>
          <span
            className="notranslate font-amiri text-xl sm:text-2xl text-gold-base block mt-2 tracking-wide"
            dir="rtl"
          >
            خاندانی شجرہ نسب
          </span>
          <div className="mt-4 flex items-center justify-center">
            <div className="h-[1px] bg-gold-base/30 w-16" />
            <span className="mx-3 text-gold-base text-sm">✦</span>
            <div className="h-[1px] bg-gold-base/30 w-16" />
          </div>
          <p className="mt-4 text-stone-600 max-w-2xl mx-auto text-sm sm:text-base font-light font-sans">
            A single unbroken 34-generation trunk from Imam Ali &amp; Bibi Fatima
            al-Zahra to Syed Muhammad Ishaq Faridpuri, continuing through the
            historical patriarchs and deceased branches of Faridpur and Patna
            City. Click any ancestor to inspect their biography.
          </p>
        </div>

        {/* Ancestor Search Bar */}
        <div className="relative max-w-xl mx-auto mb-14 z-30">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-gold-dark absolute start-4 pointer-events-none" />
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
              className="w-full ps-11 pe-10 py-3.5 rounded-lg bg-cream-light border-2 border-gold-base/40 focus:border-gold-base focus:outline-none text-sm text-stone-900 placeholder:text-stone-400 shadow-sm font-sans transition-colors"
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
            <div className="absolute inset-x-0 mt-2 bg-cream-light border border-gold-base/50 rounded-lg shadow-xl overflow-hidden max-h-80 overflow-y-auto">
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
                            className="notranslate font-amiri text-sm text-gold-dark shrink-0"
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

            // Group branches by subGroupLabel (e.g., Mahal-e-Awwal / Mahal-e-Sani) if present
            const groupedBranches = groupBranchesBySubGroup(node.branches);

            return (
              <div key={node.id} className="relative">
                {/* Mobile Era Divider (only shown below lg) */}
                {node.eraStart && (
                  <div className="lg:hidden mb-4 mt-8 first:mt-0 flex items-center gap-3">
                    <div className="h-px bg-gold-base/40 flex-1" />
                    <div className="px-3.5 py-1.5 rounded-full bg-lapis-deep border border-gold-base/50 text-center shadow-sm">
                      <span className="font-serif text-xs font-bold text-gold-light block leading-tight">
                        {node.eraStart.label}
                      </span>
                      <span
                        className="notranslate font-amiri text-xs text-gold-base block mt-0.5"
                        dir="rtl"
                      >
                        {node.eraStart.urduLabel}
                      </span>
                    </div>
                    <div className="h-px bg-gold-base/40 flex-1" />
                  </div>
                )}

                {/* Main Row: Side Era Label Column (Desktop) + Continuous Vertical Spine & Node */}
                <div className="flex flex-col lg:flex-row lg:items-start">
                  {/* Side Era Label Column (Desktop — mirrors cleanly in RTL) */}
                  <div className="hidden lg:flex lg:w-64 lg:shrink-0 lg:pe-8 lg:justify-end lg:pt-2">
                    {node.eraStart && (
                      <div className="relative text-end border-e-2 border-gold-base/60 pe-4 py-1 max-w-[230px]">
                        <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-gold-dark block">
                          {node.eraStart.period}
                        </span>
                        <h3 className="font-serif text-sm font-bold text-lapis-base leading-snug mt-0.5">
                          {node.eraStart.label}
                        </h3>
                        <span
                          className="notranslate font-amiri text-sm text-gold-base block mt-1"
                          dir="rtl"
                        >
                          {node.eraStart.urduLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Spine & Node Column */}
                  <div className="relative flex-1 ps-8 sm:ps-10 pb-6">
                    {/* Continuous Vertical Gold Spine */}
                    {!isLast && (
                      <div className="absolute start-3 sm:start-4 top-6 bottom-0 w-0.5 bg-gradient-to-b from-gold-base via-gold-base/70 to-gold-base/60 pointer-events-none" />
                    )}
                    {idx > 0 && (
                      <div className="absolute start-3 sm:start-4 top-0 h-6 w-0.5 bg-gold-base/70 pointer-events-none" />
                    )}

                    {/* Spine Medallion Bullet */}
                    <div
                      className={`absolute start-[5px] sm:start-[9px] top-4 w-4 h-4 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-300 ${
                        isSelected || isHighlighted
                          ? "bg-gold-base border-lapis-deep scale-125 shadow"
                          : node.eraStart
                          ? "bg-lapis-base border-gold-base scale-110"
                          : "bg-cream-light border-gold-base"
                      }`}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected || isHighlighted
                            ? "bg-lapis-deep"
                            : node.eraStart
                            ? "bg-gold-light"
                            : "bg-lapis-base"
                        }`}
                      />
                    </div>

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
                      className={`relative cursor-pointer rounded-lg border px-4 sm:px-5 py-3.5 transition-all duration-300 ${
                        isSelected || isHighlighted
                          ? "bg-lapis-base text-cream-light border-gold-base shadow-lg ring-2 ring-gold-base/40"
                          : "bg-cream-light border-cream-dark/80 text-stone-800 hover:border-gold-base/70 hover:shadow-md"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                              isSelected || isHighlighted
                                ? "bg-gold-base text-lapis-deep"
                                : "bg-lapis-base/10 text-lapis-base"
                            }`}
                          >
                            Gen {node.generation}
                          </span>
                          <h4
                            className={`font-serif text-base sm:text-lg font-bold leading-snug ${
                              isSelected || isHighlighted
                                ? "text-gold-light"
                                : "text-lapis-base"
                            }`}
                          >
                            {node.name}
                          </h4>
                          {node.dates && (
                            <span
                              className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
                                isSelected || isHighlighted
                                  ? "border-gold-base/40 text-gold-light bg-lapis-deep/60"
                                  : "border-gold-base/30 text-gold-dark bg-cream-base"
                              }`}
                            >
                              {node.dates}
                            </span>
                          )}
                        </div>

                        {node.urduName && (
                          <span
                            className={`notranslate font-amiri text-sm sm:text-base font-semibold shrink-0 ${
                              isSelected || isHighlighted
                                ? "text-gold-base"
                                : "text-gold-dark"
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
                              ? "text-stone-300"
                              : "text-stone-500"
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
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-gold-base/50 bg-cream-base/90 hover:bg-lapis-base hover:text-gold-light text-lapis-base text-xs font-sans font-semibold tracking-wide transition-colors shadow-sm"
                        >
                          <GitBranch className="w-3.5 h-3.5 text-gold-base" />
                          <span>
                            {node.branchSectionTitle || "Expand Historical Branches"}
                          </span>
                          {isBranchExpanded ? (
                            <ChevronDown className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {isBranchExpanded && (
                          <div className="mt-3 rounded-lg border border-gold-base/30 bg-cream-base/55 p-4 sm:p-5 space-y-5 shadow-inner">
                            {groupedBranches.map((group) => (
                              <div key={group.label || "default"} className="space-y-3">
                                {group.label && (
                                  <div className="flex items-center gap-2 pb-1.5 border-b border-gold-base/25">
                                    <span className="w-2 h-2 rounded-full bg-gold-base" />
                                    <span className="font-serif text-xs sm:text-sm font-bold text-lapis-base">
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
          <p className="inline-block px-4 py-2 rounded-md border border-gold-base/25 bg-cream-base/70 text-[11px] sm:text-xs text-stone-600 font-sans italic">
            In keeping with archival ethics and family privacy, this public
            Shajara concludes with deceased historical generations.
          </p>
        </div>
      </div>

      {/* Clean Slide-Over Bio / Details Drawer */}
      {selectedBio && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-lapis-deep/50 backdrop-blur-[2px]"
          onClick={handleCloseDrawer}
          role="dialog"
          aria-modal="true"
          aria-labelledby="bio-drawer-title"
        >
          <div
            className="relative w-full max-w-md bg-lapis-deep text-cream-light h-full overflow-y-auto border-s-2 border-gold-base/50 shadow-2xl p-6 sm:p-8 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-start justify-between gap-4 border-b border-gold-base/25 pb-5 mb-6">
                <div>
                  <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-gold-base block mb-1.5">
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
                      className="notranslate font-amiri text-xl text-gold-base block mt-2"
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
                  className="p-2 rounded-md border border-gold-base/30 text-stone-300 hover:text-gold-light hover:border-gold-base transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Structured Metadata Pills */}
              <div className="space-y-3 mb-6">
                {selectedBio.dates && (
                  <div className="flex items-center gap-2.5 text-xs text-stone-200 bg-lapis-base/80 border border-gold-base/20 rounded-md px-3.5 py-2.5">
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
                  <div className="flex items-center gap-2.5 text-xs text-stone-200 bg-lapis-base/80 border border-gold-base/20 rounded-md px-3.5 py-2.5">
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
                  <div className="flex items-center gap-2.5 text-xs text-stone-200 bg-lapis-base/80 border border-gold-base/20 rounded-md px-3.5 py-2.5">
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
              <div className="relative rounded-lg border border-gold-base/25 bg-lapis-base/60 p-5">
                <div className="corner-ornament ornament-tl" />
                <div className="corner-ornament ornament-tr" />
                <div className="corner-ornament ornament-bl" />
                <div className="corner-ornament ornament-br" />
                <h4 className="font-serif text-xs uppercase tracking-widest text-gold-light font-bold mb-2">
                  Biographical Record
                </h4>
                <p className="text-sm text-stone-200 font-sans font-light leading-relaxed">
                  {selectedBio.details}
                </p>
              </div>
            </div>

            {/* Footer Action */}
            <div className="mt-8 pt-4 border-t border-gold-base/20 flex items-center justify-between">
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
