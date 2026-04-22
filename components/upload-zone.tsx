'use client';

import { useRef, ChangeEvent } from 'react';
import { Upload } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
}

export function UploadZone({ onFilesSelected, disabled = false }: UploadZoneProps) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    onFilesSelected(files);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="w-full px-4 py-8 sm:py-10">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={handleClick}
          disabled={disabled}
          className="w-full flex flex-col items-center justify-center gap-4 p-8 sm:p-12 border-2 border-dashed border-border rounded-lg hover:bg-card/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Upload className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground" />
          <div className="text-center">
            <p className="font-semibold text-lg text-foreground">{t("uploadPhotos")}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {t("dragAndDrop")}
            </p>
          </div>
        </button>
        
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleFileChange}
          className="hidden"
          disabled={disabled}
        />
      </div>
    </div>
  );
}
