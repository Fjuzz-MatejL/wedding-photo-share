"use client";

import { useTranslation } from "@/hooks/useTranslation";

interface HeroSectionProps {
  coupleName?: string;
  weddingDate?: string;
}

export function HeroSection({
  coupleName = "Emanuele & Thivya",
  weddingDate = "April 24, 2026",
}: HeroSectionProps) {
  const { t } = useTranslation();

  return (
    <section className="w-full bg-gradient-to-b from-background to-background/95 px-4 py-12 sm:py-16 text-center">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-serif text-5xl sm:text-6xl font-light tracking-tight mb-2 text-foreground">
          {t("shareTheLove")}
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-1">
          {coupleName}
        </p>
        <p className="text-sm sm:text-base text-muted-foreground mb-8">
          {weddingDate}
        </p>
        <p className="text-foreground/80 leading-relaxed max-w-xl mx-auto">
          {t("captureAndShare")}
        </p>
      </div>
    </section>
  );
}
