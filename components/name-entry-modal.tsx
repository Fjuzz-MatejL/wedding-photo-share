"use client";

import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";

interface NameEntryModalProps {
  onNameSubmit: (name: string) => void;
}

export function NameEntryModal({ onNameSubmit }: NameEntryModalProps) {
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t, language } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setIsSubmitting(true);
      onNameSubmit(name.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-2xl shadow-2xl max-w-md w-full">
        <div className="p-8 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-4xl font-light text-foreground">
              {language === "it" ? "Benvenuto" : "Welcome"}
            </h2>
            <p className="text-muted-foreground">
              {language === "it" ? "Come ti chiami?" : "What's your name?"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder={t("yourNamePlaceholder")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground text-center text-lg"
              autoFocus
            />

            <button
              type="submit"
              disabled={!name.trim() || isSubmitting}
              className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (language === "it" ? "Continua..." : "Continuing...") : t("continue")}
            </button>
          </form>

          <p className="text-xs text-muted-foreground text-center">
            {language === "it" 
              ? "Il tuo nome sarà associato alle foto che carichi."
              : "Your name will be associated with photos you upload."}
          </p>
        </div>
      </div>
    </div>
  );
}
