"use client";

import { useLanguage } from "./useLanguage";
import { translations, TranslationKey } from "@/lib/translations";

export function useTranslation() {
  const language = useLanguage();

  const t = (key: TranslationKey, params?: Record<string, string | number>) => {
    let text = translations[language][key] as string;

    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (key.includes("NPhotos") && k === "count") {
          const count = v as number;
          const pluralKey = count === 1 ? key.replace("NPhotos", "NPhotos_plural") : key;
          if (pluralKey !== key) {
            text = translations[language][pluralKey] as string;
          }
          text = text.replace(`{{${k}}}`, String(count));
        } else {
          text = text.replace(`{{${k}}}`, String(v));
        }
      });
    }

    return text;
  };

  return { t, language };
}
