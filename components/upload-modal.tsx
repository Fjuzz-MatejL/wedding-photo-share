'use client';

import { useState } from 'react';
import { X, Upload } from 'lucide-react';
import { UploadZone } from './upload-zone';
import { ImagePreview } from './image-preview';
import { ProgressBar } from './progress-bar';
import { useTranslation } from '@/hooks/useTranslation';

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
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles([...selectedFiles, ...files]);
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();

      selectedFiles.forEach((file, index) => {
        formData.append('files', file);
        setTimeout(() => {
          setUploadProgress(((index + 1) / selectedFiles.length) * 90);
        }, index * 500);
      });

      formData.append('guestName', guestName);
      formData.append('guestIdentifier', guestIdentifier);

      const response = await fetch('/api/photos/upload', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();

      setUploadProgress(100);
      onUploadSuccess(data.count);

      setTimeout(() => {
        setSelectedFiles([]);
        setUploadProgress(0);
        onClose();
      }, 1000);
    } catch (error) {
      console.error('[v0] Upload error:', error);
      alert(t("uploadFailed"));
      setUploadProgress(0);
    } finally {
      setIsUploading(false);
    }
  };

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

          {selectedFiles.length > 0 && (
            <>
              <ImagePreview files={selectedFiles} onRemove={handleRemoveFile} />

              <button
                onClick={handleUpload}
                disabled={isUploading || selectedFiles.length === 0}
                className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                <Upload className="w-5 h-5" />
                {isUploading ? t("uploading") : t("uploadNPhotos", { count: selectedFiles.length })}
              </button>
            </>
          )}

          <ProgressBar progress={uploadProgress} isVisible={isUploading} />
        </div>
      </div>
    </div>
  );
}
