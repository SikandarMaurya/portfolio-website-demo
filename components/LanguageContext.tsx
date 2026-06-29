"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "hi";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.resume": "Resume",
    "hero.available": "Available for work",
    "hero.building": "Building digital",
    "hero.experiences": "experiences.",
    "hero.desc":
      "Senior Frontend Engineer & UI/UX Designer specializing in building exceptional, high-quality websites and applications.",
    "hero.talk": "Let's Talk",
  },
  hi: {
    "nav.about": "मेरे बारे में",
    "nav.experience": "अनुभव",
    "nav.projects": "प्रोजेक्ट्स",
    "nav.contact": "संपर्क करें",
    "nav.resume": "रिज़्यूमे",
    "hero.available": "काम के लिए उपलब्ध",
    "hero.building": "डिजिटल",
    "hero.experiences": "अनुभव बनाना।",
    "hero.desc":
      "सीनियर फ्रंटएंड इंजीनियर और UI/UX डिज़ाइनर जो असाधारण, उच्च-गुणवत्ता वाली वेबसाइट और एप्लिकेशन बनाने में विशेषज्ञ हैं।",
    "hero.talk": "बात करें",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const t = (key: string) => {
    // Return key during SSR to avoid hydration mismatch if relying on language
    // But since default is 'en' on both, it should be fine.
    if (!mounted) {
      return translations.en[key as keyof typeof translations.en] || key;
    }
    return (
      translations[language][key as keyof typeof translations.en] || key
    );
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
