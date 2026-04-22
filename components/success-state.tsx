'use client';

import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface SuccessStateProps {
  isVisible: boolean;
  photoCount: number;
}

export function SuccessState({ isVisible, photoCount }: SuccessStateProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg p-8 sm:p-12 max-w-md w-full text-center">
        <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
        <h2 className="font-serif text-3xl font-light mb-2 text-foreground">
          Thank You!
        </h2>
        <p className="text-muted-foreground mb-2">
          We&apos;ve received your {photoCount} {photoCount === 1 ? 'photo' : 'photos'}.
        </p>
        <p className="text-muted-foreground text-sm mb-8">
          Your memories are now part of our gallery.
        </p>
        
        <Link
          href="/gallery"
          className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
        >
          View the Gallery
        </Link>
      </div>
    </div>
  );
}
