'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X, Heart, MessageCircle, Download, Trash2, Clock, Play, Pause } from 'lucide-react';
import type { Photo, Comment } from '@/lib/supabase';
import { getMediaType } from '@/lib/supabase';
import { formatDistanceToNow } from 'date-fns';
import { useTranslation } from '@/hooks/useTranslation';

interface PhotoCarouselProps {
  photos: Photo[];
  initialIndex: number;
  comments: { [key: string]: Comment[] };
  reactions: { [key: string]: boolean };
  guestName: string;
  guestIdentifier: string;
  onClose: () => void;
  onReactionToggle: (photoId: string) => void;
  onCommentAdd: (photoId: string, name: string, text: string) => void;
  onPhotoDelete?: (photoId: string) => void;
  onFetchComments: (photoId: string) => void;
}

export function PhotoCarousel({
  photos,
  initialIndex,
  comments,
  reactions,
  guestName,
  guestIdentifier,
  onClose,
  onReactionToggle,
  onCommentAdd,
  onPhotoDelete,
  onFetchComments,
  allowSwipe = true
}: PhotoCarouselProps) {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [commentText, setCommentText] = useState('');
  const [commentName, setCommentName] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const commentsEndRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Touch swipe handlers
  const minSwipeDistance = 50;
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (Math.abs(distance) > minSwipeDistance) {
      if (distance > 0) {
        handleNext();
      } else {
        handlePrevious();
      }
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  const currentPhoto = photos[currentIndex];
  const currentMediaType = currentPhoto ? getMediaType(currentPhoto.url) : 'image';
  const photoComments = comments[currentPhoto?.id];
  const commentsLoaded = photoComments !== undefined;
  const hasReacted = reactions[currentPhoto?.id] || false;
  const reactionCount = currentPhoto?.reactions_count || 0;
  const isOwnPhoto = currentPhoto?.guest_name === guestName || 
    (currentPhoto?.guest_name === null && currentPhoto?.guest_identifier === guestIdentifier);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex]);

  // Lazy-fetch comments when current photo changes
  useEffect(() => {
    if (currentPhoto && !comments[currentPhoto.id]) {
      onFetchComments(currentPhoto.id);
    }
  }, [currentIndex]);

  // Auto-scroll comments to bottom
  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [photoComments]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim() && currentPhoto) {
      onCommentAdd(currentPhoto.id, commentName || 'Guest', commentText.trim());
      setCommentText('');
      setCommentName('');
    }
  };

const handleDownload = async () => {
    if (!currentPhoto) return;
    
    try {
      const response = await fetch(currentPhoto.url);
      if (!response.ok) throw new Error('Download failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `wedding-photo-${currentPhoto.id.substring(0, 8)}.jpg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('[v0] Download error:', error);
      alert('Failed to download photo');
    }
  };

  const handleDelete = async () => {
    if (!currentPhoto || !window.confirm(t("confirmDelete"))) {
      return;
    }

    setIsDeleting(true);
    try {
      const response = await fetch('/api/photos/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          photoId: currentPhoto.id,
          guestIdentifier,
          guestName
        })
      });

      if (!response.ok) {
        throw new Error('Failed to delete');
      }

      onPhotoDelete?.(currentPhoto.id);
      onClose();
    } catch (error) {
      console.error('[v0] Delete error:', error);
      alert('Failed to delete photo');
    } finally {
      setIsDeleting(false);
    }
  };

  if (!currentPhoto) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
      onTouchStart={allowSwipe ? onTouchStart : undefined}
      onTouchMove={allowSwipe ? onTouchMove : undefined}
      onTouchEnd={allowSwipe ? onTouchEnd : undefined}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-white hover:bg-white/10 rounded-lg transition-colors z-10"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="flex h-full w-full flex-col md:flex-row">
        {/* Main image area */}
        <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
          {/* Photo or Video */}
          <div className="relative w-full h-full max-w-4xl max-h-screen flex items-center justify-center">
            {currentMediaType === 'video' ? (
              <video
                ref={videoRef}
                src={currentPhoto.url}
                controls
                autoPlay={isPlaying}
                className="max-w-full max-h-full object-contain rounded-lg"
                onEnded={() => setIsPlaying(false)}
              />
            ) : (
              <img
                src={currentPhoto.url}
                alt="Full size photo"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            )}

            {/* Video play button overlay */}
            {currentMediaType === 'video' && !isPlaying && (
              <button
                onClick={() => {
                  setIsPlaying(true);
                  videoRef.current?.play();
                }}
                className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-10 h-10 text-white ml-1" />
                </div>
              </button>
            )}

            {/* Navigation arrows */}
            {photos.length > 1 && (
              <>
                <button
                  onClick={handlePrevious}
                  className="absolute left-2 md:left-4 p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                  title="Previous photo (← arrow key)"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-2 md:right-4 p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                  title="Next photo (→ arrow key)"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>

                {/* Photo counter */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 px-4 py-2 rounded-full text-white text-sm">
                  {currentIndex + 1} / {photos.length}
                </div>
              </>
            )}
          </div>

          {/* Guest info and action buttons */}
          <div className="w-full max-w-4xl mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-white/80">
              {currentPhoto.guest_name && (
                <span>{t("sharedBy")} {currentPhoto.guest_name}</span>
              )}
              {currentPhoto.guest_name && currentPhoto.created_at && <span>•</span>}
              {currentPhoto.created_at && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatDistanceToNow(new Date(currentPhoto.created_at), { addSuffix: true })}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onReactionToggle(currentPhoto.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  hasReacted
                    ? 'bg-primary/20 text-primary'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <Heart className={`w-5 h-5 ${hasReacted ? 'fill-current' : ''}`} />
                <span className="text-sm">{reactionCount}</span>
              </button>

              <button
                onClick={handleDownload}
                className="p-2 bg-white/10 text-white hover:bg-white/20 rounded-lg transition-colors"
                title={currentMediaType === 'video' ? 'Download video' : 'Download photo'}
              >
                <Download className="w-5 h-5" />
              </button>

              {isOwnPhoto && (
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="p-2 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-lg transition-colors disabled:opacity-50"
                  title="Delete photo"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Comments sidebar */}
        <div className="w-full md:w-96 bg-black/50 border-l border-white/10 flex flex-col h-96 md:h-full">
          {/* Comments header */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center gap-2 text-white">
              <MessageCircle className="w-5 h-5" />
              <h3 className="font-medium">{commentsLoaded ? photoComments.length : "..."} {t("comments")}</h3>
            </div>
          </div>

          {/* Comments list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {!commentsLoaded ? (
              <div className="text-center text-white/50 text-sm py-8">Loading comments...</div>
            ) : photoComments.length > 0 ? (
              photoComments.map(comment => (
                <div key={comment.id} className="bg-white/5 rounded p-3">
                  <p className="text-xs font-medium text-white">
                    {comment.guest_name || 'Guest'}
                  </p>
                  <p className="text-xs text-white/80 mt-1">
                    {comment.text}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center text-white/50 text-sm py-8">No comments yet</div>
            )}
            <div ref={commentsEndRef} />
          </div>

          {/* Add comment form */}
          <form onSubmit={handleAddComment} className="p-4 border-t border-white/10 space-y-2">
            <input
              type="text"
              placeholder={t("yourName")}
              value={commentName}
              onChange={(e) => setCommentName(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white/10 border border-white/20 rounded text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <textarea
              placeholder={t("addComment")}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white/10 border border-white/20 rounded text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={2}
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              className="w-full px-3 py-2 text-sm bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {t("postComment")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
