'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import { PhotoCard } from './photo-card';
import { PhotoCarousel } from './photo-carousel';
import type { Photo, Comment } from '@/lib/supabase';
import { useTranslation } from '@/hooks/useTranslation';

interface GalleryViewProps {
  photos: Photo[];
  reactions: { [key: string]: boolean };
  comments: { [key: string]: Comment[] };
  onReactionToggle: (photoId: string) => void;
  onCommentAdd: (photoId: string, name: string, text: string) => void;
  onPhotoDelete?: (photoId: string) => void;
  onFetchComments: (photoId: string) => void;
  guestIdentifier: string;
  guestName?: string;
  isLoading?: boolean;
}

export function GalleryView({
  photos,
  reactions,
  comments,
  onReactionToggle,
  onCommentAdd,
  onPhotoDelete,
  onFetchComments,
  guestIdentifier,
  guestName = '',
  isLoading = false
}: GalleryViewProps) {
  const { t } = useTranslation();
  const [filterMode, setFilterMode] = useState<'all' | 'my-uploads'>('all');
  const [carouselOpen, setCarouselOpen] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set());

  // Update filtered photos when filter mode changes or photos change
  const displayPhotos = filterMode === 'my-uploads' 
    ? photos.filter(photo => {
        // A photo is "mine" if the guest name matches or if it has no guest name and was just uploaded
        return photo.guest_name === guestName || (photo.guest_name === null && photo.guest_identifier === guestIdentifier);
      })
    : photos;

  const handlePhotoClick = (photo: Photo) => {
    const index = displayPhotos.findIndex(p => p.id === photo.id);
    setCarouselIndex(index);
    setCarouselOpen(true);
  };

  const togglePhotoSelect = (photoId: string) => {
    const newSelected = new Set(selectedPhotos);
    if (newSelected.has(photoId)) {
      newSelected.delete(photoId);
    } else {
      newSelected.add(photoId);
    }
    setSelectedPhotos(newSelected);
  };

  const downloadSelectedPhotos = async () => {
    if (selectedPhotos.size === 0) return;

    const selectedPhotoObjects = displayPhotos.filter(p => selectedPhotos.has(p.id));

    for (const photo of selectedPhotoObjects) {
      try {
        const response = await fetch(photo.url);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `wedding-photo-${photo.id.substring(0, 8)}.jpg`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } catch (error) {
        console.error('[v0] Download error:', error);
      }
    }

    setSelectedPhotos(new Set());
  };
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Loading gallery...</div>
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <p className="text-lg text-muted-foreground text-center">
          {t("noPhotosYet")}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-serif font-light text-foreground">
            {t("weddingGallery")}
          </h2>

          {/* Filter tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterMode === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {t("allPhotos")} ({photos.length})
            </button>
            <button
              onClick={() => setFilterMode('my-uploads')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterMode === 'my-uploads'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {t("myUploads")} (
              {photos.filter(p => p.guest_name === guestName || (p.guest_name === null && p.guest_identifier === guestIdentifier)).length}
              )
            </button>
          </div>
        </div>

        {displayPhotos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <p className="text-lg text-muted-foreground text-center">
              {t("youHaventUploaded")}
            </p>
          </div>
        ) : (
          <>
            {/* Multi-select toolbar */}
            {selectedPhotos.size > 0 && (
              <div className="mb-6 flex items-center justify-between bg-primary/10 p-4 rounded-lg border border-primary/20">
                <p className="text-sm font-medium text-foreground">
                  {selectedPhotos.size} {selectedPhotos.size === 1 ? t("photoSelected") : t("photosSelected")}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedPhotos(new Set(displayPhotos.map(p => p.id)))}
                    className="px-3 py-1 text-sm bg-muted text-foreground rounded hover:bg-muted/80 transition-colors"
                  >
                    {t("selectAll")}
                  </button>
                  <button
                    onClick={() => setSelectedPhotos(new Set())}
                    className="px-3 py-1 text-sm bg-muted text-foreground rounded hover:bg-muted/80 transition-colors"
                  >
                    {t("clear")}
                  </button>
                  <button
                    onClick={downloadSelectedPhotos}
                    className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    {t("downloadAll")}
                  </button>
                </div>
              </div>
            )}

            {/* Photo grid with selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayPhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  className="relative group"
                >
                  {/* Selection checkbox */}
                  <button
                    onClick={() => togglePhotoSelect(photo.id)}
                    className={`absolute top-2 left-2 w-6 h-6 rounded border-2 flex items-center justify-center z-20 transition-colors ${
                      selectedPhotos.has(photo.id)
                        ? 'bg-primary border-primary'
                        : 'bg-white/80 border-white/60 group-hover:border-white'
                    }`}
                  >
                    {selectedPhotos.has(photo.id) && (
                      <span className="text-white text-sm font-bold">✓</span>
                    )}
                  </button>

                  <PhotoCard
                    photo={photo}
                    reactions={reactions}
                    comments={comments[photo.id]}
                    onReactionToggle={onReactionToggle}
                    onCommentAdd={onCommentAdd}
                    onPhotoDelete={onPhotoDelete}
                    onPhotoClick={handlePhotoClick}
                    onFetchComments={onFetchComments}
                    guestIdentifier={guestIdentifier}
                    guestName={guestName}
                    isOwnPhoto={photo.guest_name === guestName || (photo.guest_name === null && photo.guest_identifier === guestIdentifier)}
                  />
                </div>
              ))}
            </div>

            {/* Carousel modal */}
            {carouselOpen && (
              <PhotoCarousel
                photos={displayPhotos}
                initialIndex={carouselIndex}
                comments={comments}
                reactions={reactions}
                guestName={guestName}
                guestIdentifier={guestIdentifier}
                onClose={() => setCarouselOpen(false)}
                onReactionToggle={onReactionToggle}
                onCommentAdd={onCommentAdd}
                onPhotoDelete={onPhotoDelete}
                onFetchComments={onFetchComments}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
