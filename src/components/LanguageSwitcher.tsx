"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";

export type LangCode = "en" | "ur" | "hi" | "fa" | "ar";

interface LanguageOption {
  code: LangCode;
  label: string;
  englishName: string;
  dir: "ltr" | "rtl";
}

const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", englishName: "English", dir: "ltr" },
  { code: "ur", label: "اردو", englishName: "Urdu", dir: "rtl" },
  { code: "hi", label: "हिन्दी", englishName: "Hindi", dir: "ltr" },
  { code: "fa", label: "فارسی", englishName: "Farsi", dir: "rtl" },
  { code: "ar", label: "العربية", englishName: "Arabic", dir: "rtl" }
];

const STORAGE_KEY = "faridpur_archive_lang";
const RTL_LANGS: LangCode[] = ["ur", "fa", "ar"];

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay?: boolean;
          },
          elementId: string
        ) => unknown;
      };
    };
  }
}

function setGoogTransCookie(lang: LangCode) {
  const host = window.location.hostname;
  const expiryPast = "expires=Thu, 01 Jan 1970 00:00:00 GMT";

  if (lang === "en") {
    document.cookie = `googtrans=; ${expiryPast}; path=/`;
    document.cookie = `googtrans=/en/en; path=/`;
    if (host.includes(".")) {
      document.cookie = `googtrans=; ${expiryPast}; path=/; domain=.${host}`;
      document.cookie = `googtrans=/en/en; path=/; domain=.${host}`;
    }
  } else {
    document.cookie = `googtrans=/en/${lang}; path=/`;
    if (host.includes(".")) {
      document.cookie = `googtrans=/en/${lang}; path=/; domain=.${host}`;
    }
  }
}

function applyDocumentDirection(lang: LangCode) {
  const isRtl = RTL_LANGS.includes(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl ? "rtl" : "ltr";
}

function triggerGoogleCombo(lang: LangCode): boolean {
  const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (!combo) return false;
  combo.value = lang;
  combo.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}

export const LanguageSwitcher: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<LangCode>("en");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const applyTranslationWithRetry = useCallback((lang: LangCode) => {
    setGoogTransCookie(lang);
    applyDocumentDirection(lang);

    if (triggerGoogleCombo(lang)) {
      return;
    }

    let attempts = 0;
    const interval = window.setInterval(() => {
      attempts += 1;
      if (triggerGoogleCombo(lang) || attempts >= 24) {
        window.clearInterval(interval);
      }
    }, 250);
  }, []);

  // Load saved preference and mount hidden Google Translate script once
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LangCode | null;
    const validSaved =
      saved && LANGUAGES.some((l) => l.code === saved) ? saved : "en";

    applyDocumentDirection(validSaved);
    if (validSaved !== "en") {
      setGoogTransCookie(validSaved);
    }

    // Update React state asynchronously to satisfy React Compiler / ESLint rules
    const initTimer = window.setTimeout(() => {
      setCurrentLang(validSaved);
    }, 0);

    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,ur,hi,fa,ar",
            autoDisplay: false
          },
          "google_translate_element"
        );

        if (validSaved !== "en") {
          window.setTimeout(() => {
            triggerGoogleCombo(validSaved);
          }, 400);
        }
      }
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    } else if (validSaved !== "en") {
      applyTranslationWithRetry(validSaved);
    }

    return () => {
      window.clearTimeout(initTimer);
    };
  }, [applyTranslationWithRetry]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelectLanguage = (lang: LangCode) => {
    const previousLang = currentLang;
    setCurrentLang(lang);
    setIsOpen(false);
    window.localStorage.setItem(STORAGE_KEY, lang);
    setGoogTransCookie(lang);
    applyDocumentDirection(lang);

    if (lang === "en" && previousLang !== "en") {
      // Ensure clean restoration of original English DOM
      const triggered = triggerGoogleCombo("en");
      if (!triggered) {
        window.location.reload();
      } else {
        // Google Translate sometimes leaves residual translated nodes when reverting to source language
        window.setTimeout(() => {
          if (document.documentElement.classList.contains("translated-rtl") || document.documentElement.classList.contains("translated-ltr")) {
            window.location.reload();
          }
        }, 350);
      }
      return;
    }

    applyTranslationWithRetry(lang);
  };

  const activeOption =
    LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <div ref={dropdownRef} className="notranslate relative inline-block">
      {/* Hidden Google Translate mount point */}
      <div
        id="google_translate_element"
        className="hidden"
        aria-hidden="true"
      />

      {/* Archival Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select archive language"
        className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-md border border-gold-base/45 bg-lapis-base/90 hover:bg-lapis-medium hover:border-gold-light text-gold-light text-xs font-sans font-medium transition-colors shadow-sm"
      >
        <Globe className="w-3.5 h-3.5 text-gold-base shrink-0" />
        <span
          className={`leading-none ${
            activeOption.code === "ur" ? "font-urdu text-xs" : ""
          }`}
        >
          {activeOption.label}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-gold-base/80 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <ul
          role="listbox"
          aria-label="Languages"
          className="absolute end-0 mt-2 w-44 rounded-lg border border-gold-base/50 bg-lapis-deep/95 backdrop-blur-md shadow-2xl py-1.5 z-50 overflow-hidden"
        >
          {LANGUAGES.map((option) => {
            const isSelected = option.code === currentLang;
            return (
              <li key={option.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelectLanguage(option.code)}
                  className={`w-full px-3.5 py-2.5 text-xs flex items-center justify-between gap-2 transition-colors ${
                    isSelected
                      ? "bg-lapis-medium text-gold-light font-semibold"
                      : "text-cream-light/90 hover:bg-lapis-base hover:text-gold-light"
                  }`}
                >
                  <span
                    className={`text-sm leading-snug ${
                      option.code === "ur" ? "font-urdu" : ""
                    }`}
                    dir={option.dir}
                    lang={option.code}
                  >
                    {option.label}
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-stone-400">
                    <span>{option.code}</span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-gold-base" />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher;
