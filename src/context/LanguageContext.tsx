import React, { createContext, useContext, useEffect, useState } from "react";

import { setCurrentLanguage } from "./languageStore";

export type LanguageCode = "am" | "om" | "ti" | "so" | "en";

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<LanguageCode>("en");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("dashen_language");
      if (raw === "am" || raw === "om" || raw === "ti" || raw === "so" || raw === "en") {
        setLanguage(raw);
        setCurrentLanguage(raw);
        return;
      }
    } catch {
      // ignore
    }
    setCurrentLanguage("en");
  }, []);

  useEffect(() => {
    setCurrentLanguage(language);
    try {
      localStorage.setItem("dashen_language", language);
    } catch {
      // ignore
    }

    window.dispatchEvent(new CustomEvent("dashen_language_changed", { detail: { language } }));
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
};
