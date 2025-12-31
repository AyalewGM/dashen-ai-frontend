import type { LanguageCode } from "./LanguageContext";

let currentLanguage: LanguageCode = "en";

export const setCurrentLanguage = (lang: LanguageCode) => {
  currentLanguage = lang;
};

export const getCurrentLanguage = (): LanguageCode => currentLanguage;
