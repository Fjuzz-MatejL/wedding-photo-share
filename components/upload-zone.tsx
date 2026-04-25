'use client';

import { useRef, ChangeEvent, useState } from 'react';
import { Upload, Camera } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
}

export function UploadZone({ onFilesSelected, disabled = false }: UploadZoneProps) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFilesSelected(files);
    }
    // Reset input so same file can be selected again
    e.target.value = '';
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleCameraCapture = () => {
    cameraInputRef.current?.click();
  };

  // Check if on mobile (has touch and camera)
  const isMobile = typeof navigator !== 'undefined' && 
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  return (
    <div className="w-full px-4 py-8 sm:py-10">
      <div className="max-w-2xl mx-auto space-y-4">
        {/* Main upload button */}
        <button
          onClick={handleClick}
          disabled={disabled || isCapturing}
          className="w-full flex flex-col items-center justify-center gap-4 p-8 sm:p-12 border-2 border-dashed border-border rounded-lg hover:bg-card/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCapturing ? (
            <Camera className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground animate-pulse" />
          ) : (
            <Upload className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground" />
          )}
          <div className="text-center">
            <p className="font-semibold text-lg text-foreground">{t("uploadPhotos")}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {t("dragAndDrop")}
            </p>
          </div>
        </button>
        
        {/* Camera capture button for mobile */}
        {isMobile && (
          <button
            onClick={handleCameraCapture}
            disabled={disabled || isCapturing}
            className="w-full flex items-center justify-center gap-3 py-4 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Camera className="w-6 h-6" />
            <span className="font-medium">Take Photo / Video</span>
          </button>
        )}
        
        {/* Hidden input for file selection */}
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleFileChange}
          className="hidden"
          disabled={disabled}
        />
        
        {/* Hidden input for camera capture - capture directly */}
        <input
          ref={cameraInputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
          disabled={disabled}
        />
      </div>
    </div>
  );
}
