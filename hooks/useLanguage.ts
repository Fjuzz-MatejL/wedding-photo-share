"use client";

import { useState, useEffect } from "react";

type Language = "en" | "it" | "sk";

export function useLanguage() {
  const [language, setLanguage] = useState<Language>("sk");

  useEffect(() => {
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith("sk") || browserLang.startsWith("cs")) {
      setLanguage("sk");
    } else if (browserLang.startsWith("it")) {
      setLanguage("it");
    } else if (browserLang.startsWith("en")) {
      setLanguage("en");
    } else {
      setLanguage("sk");
    }
  }, []);

  return language;
}
