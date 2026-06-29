"use client";

import { useLanguage } from "./LanguageContext";
import { Globe } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-full glass border border-foreground/10 flex items-center justify-center text-text-secondary hover:text-foreground hover:bg-foreground/5 transition-all hover-target"
        aria-label="Toggle language"
      >
        <Globe className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute right-0 mt-2 w-32 rounded-xl glass border border-foreground/10 overflow-hidden z-50 flex flex-col"
          >
            <button
              onClick={() => {
                setLanguage("en");
                setIsOpen(false);
              }}
              className={`px-4 py-2 text-sm text-left hover:bg-foreground/5 transition-colors ${
                language === "en" ? "font-bold text-foreground" : "text-text-secondary"
              }`}
            >
              English
            </button>
            <button
              onClick={() => {
                setLanguage("hi");
                setIsOpen(false);
              }}
              className={`px-4 py-2 text-sm text-left hover:bg-foreground/5 transition-colors ${
                language === "hi" ? "font-bold text-foreground" : "text-text-secondary"
              }`}
            >
              हिंदी
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
