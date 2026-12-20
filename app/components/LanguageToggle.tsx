"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { Languages } from "lucide-react";

export default function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-sm font-medium text-white/60 transition-all hover:border-phosphor/40 hover:text-phosphor"
      aria-label="Toggle language"
    >
      <Languages className="h-4 w-4" />
      <span>{lang === "en" ? "العربية" : "EN"}</span>
    </button>
  );
}
