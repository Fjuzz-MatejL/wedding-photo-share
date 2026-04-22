'use client';

import { Plus } from 'lucide-react';

interface FloatingUploadButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function FloatingUploadButton({ onClick, disabled = false }: FloatingUploadButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="fixed bottom-6 right-6 w-16 h-16 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center z-40 hover:shadow-xl"
      title="Upload photos"
      aria-label="Upload photos"
    >
      <Plus className="w-8 h-8" />
    </button>
  );
}
