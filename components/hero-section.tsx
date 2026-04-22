"use client";

interface HeroSectionProps {
  coupleName?: string;
  weddingDate?: string;
}

export function HeroSection({
  coupleName = "Emanuele & Thivya",
  weddingDate = "April 24, 2026",
}: HeroSectionProps) {
  return (
    <section className="w-full bg-gradient-to-b from-background to-background/95 px-4 py-12 sm:py-16 text-center">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-serif text-5xl sm:text-6xl font-light tracking-tight mb-2 text-foreground">
          Share the Love
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-1">
          {coupleName}
        </p>
        <p className="text-sm sm:text-base text-muted-foreground mb-8">
          {weddingDate}
        </p>
        <p className="text-foreground/80 leading-relaxed max-w-xl mx-auto">
          Capture and share your favorite moments from our special day. Upload
          your photos and celebrate with us.
          <br />
          <br />
          Cattura e condividi i tuoi momenti più belli di questo giorno
          speciale. Carica le tue foto e festeggia con noi.
        </p>
      </div>
    </section>
  );
}
