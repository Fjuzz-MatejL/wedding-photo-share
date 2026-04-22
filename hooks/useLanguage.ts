"use client";

import { useState, useEffect } from "react";

type Language = "en" | "it";

export function useLanguage() {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith("it")) {
      setLanguage("it");
    } else {
      setLanguage("en");
    }
  }, []);

  return language;
}
