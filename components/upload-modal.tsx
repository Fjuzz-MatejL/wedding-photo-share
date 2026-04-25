'use client';

import { useEffect, useState, useRef } from 'react';
import { X, Upload } from 'lucide-react';
import { UploadZone } from './upload-zone';
import { ProgressBar } from './progress-bar';
import { useTranslation } from '@/hooks/useTranslation';
import { usePhotoUpload } from '@/lib/upload-client';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  guestName: string;
  guestIdentifier: string;
  onUploadSuccess: (count: number) => void;
}

export function UploadModal({
  isOpen,
  onClose,
  guestName,
  guestIdentifier,
  onUploadSuccess
}: UploadModalProps) {
  const { t } = useTranslation();
  const { uploadFiles, files, isUploading, error, reset } = usePhotoUpload();
  const [savedCount, setSavedCount] = useState(0);
  const savedKeysRef = useRef<Set<string>>(new Set());
  const isSavingRef = useRef(false);

  useEffect(() => {
    const saveToDatabase = async () => {
      if (isSavingRef.current) return;
      
      const successfulFiles = files.filter(f => f.status === 'success');
      if (successfulFiles.length === 0) return;
      
      isSavingRef.current = true;
      
      for (const file of successfulFiles) {
        const fileKey = file.key || file.name;
        
        if (savedKeysRef.current.has(fileKey)) {
          continue;
        }
        
        savedKeysRef.current.add(fileKey);
        
        try {
          console.log('[pushduck] Saving file:', file);
          
          const response = await fetch('/api/photos/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              key: fileKey,
              fileName: file.name,
              guestName,
              guestIdentifier,
            }),
          });
          
          if (response.ok) {
            setSavedCount(prev => prev + 1);
          }
        } catch (err) {
          console.error('[pushduck] Failed to save photo to database:', err);
        }
      }
      
      isSavingRef.current = false;
    };

    if (files.length > 0 && files.every(f => f.status === 'success')) {
      saveToDatabase();
    }
  }, [files, guestName, guestIdentifier]);

  useEffect(() => {
    if (savedCount > 0 && savedCount === files.filter(f => f.status === 'success').length) {
      onUploadSuccess(savedCount);
      setTimeout(() => {
        reset();
        setSavedCount(0);
        savedKeysRef.current.clear();
        saveCompleteRef.current = true;
        onClose();
      }, 1000);
    }
  }, [savedCount, files, onUploadSuccess, reset, onClose]);

  useEffect(() => {
    if (error) {
      console.error('[pushduck] Upload error:', error);
      alert(t("uploadFailed"));
    }
  }, [error, t]);

  const handleFilesSelected = (newFiles: File[]) => {
    if (newFiles.length > 0 && !isUploading) {
      uploadFiles(newFiles, { guestName, guestIdentifier });
    }
  };

  // Calculate progress from pushduck files (includes uploading progress)
  const uploadProgress = files.length > 0
    ? files.reduce((sum, f) => sum + (f.status === 'success' ? 100 : f.progress || 0), 0) / files.length
    : 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-background border-b border-border flex items-center justify-between p-6">
          <h2 className="font-serif text-2xl font-light text-foreground">
            {t("uploadPhotos")}
          </h2>
          <button
            onClick={onClose}
            disabled={isUploading}
            className="p-2 hover:bg-muted rounded-lg transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <UploadZone onFilesSelected={handleFilesSelected} disabled={isUploading} />

          {(isUploading || files.length > 0) && (
            <ProgressBar progress={uploadProgress} isVisible={true} />
          )}

          {savedCount > 0 && (
            <p className="text-center text-green-600">
              Upload complete!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
