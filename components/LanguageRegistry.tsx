"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { translations } from "@/i18n";
import type { Language, TranslationSchema } from "@/types/i18n";

type LanguageContextType = {
  lang: Language;
  toggleLang: () => void;
  setLang: (lang: Language) => void;
  t: TranslationSchema;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageRegistry");
  return ctx;
}

function writeLang(lang: Language) {
  // Guarda en cookie (accesible server-side) y localStorage como fallback
  document.cookie = `lang=${lang};path=/;max-age=31536000`;
  localStorage.setItem("lang", lang);
  window.dispatchEvent(new Event("storage"));
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}

function getSnapshot(): Language {
  const stored = localStorage.getItem("lang");
  return stored === "es" ? "es" : "en";
}

export default function LanguageRegistry({
  children,
  initialLang, // 👈 viene del servidor
}: {
  children: React.ReactNode;
  initialLang: Language;
}) {
  // ✅ Usa initialLang como getServerSnapshot — sin flash
  const lang = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => initialLang, // 👈 el servidor ya sabe el idioma
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Language) => writeLang(next);
  const toggleLang = () => writeLang(lang === "en" ? "es" : "en");

  const value = {
    lang,
    toggleLang,
    setLang,
    t: translations[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
