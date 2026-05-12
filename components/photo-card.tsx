'use client';

import { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Download, Trash2, Clock, Play } from 'lucide-react';
import type { Photo, Comment } from '@/lib/supabase';
import { getMediaType } from '@/lib/supabase';
import { formatDistanceToNow } from 'date-fns';
import { useTranslation } from '@/hooks/useTranslation';
import { VideoThumbnail } from './video-thumbnail';

interface PhotoCardProps {
  photo: Photo & { reactions_count?: number; comments_count?: number };
  reactions: { [key: string]: boolean };
  comments: Comment[] | undefined;
  onReactionToggle: (photoId: string) => void;
  onCommentAdd: (photoId: string, name: string, text: string) => void;
  onPhotoDelete?: (photoId: string) => void;
  onPhotoClick?: (photo: Photo) => void;
  onFetchComments?: (photoId: string) => void;
  guestIdentifier: string;
  guestName?: string;
  isOwnPhoto?: boolean;
}

export function PhotoCard({
  photo,
  reactions,
  comments,
  onReactionToggle,
  onCommentAdd,
  onPhotoDelete,
  onPhotoClick,
  onFetchComments,
  guestIdentifier,
  guestName: parentGuestName = '',
  isOwnPhoto = false
}: PhotoCardProps) {
  const { t } = useTranslation();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentName, setCommentName] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (showComments && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [showComments]);

  useEffect(() => {
    if (showComments && !comments) {
      onFetchComments?.(photo.id);
    }
  }, [showComments]);

  const hasReacted = reactions[photo.id] || false;
  const reactionCount = photo.reactions_count || 0;

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onCommentAdd(photo.id, commentName || 'Guest', commentText.trim());
      setCommentText('');
      setCommentName('');
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(photo.url);
      if (!response.ok) throw new Error('Download failed');
      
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
      alert('Failed to download photo');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(t("confirmDelete"))) {
      return;
    }

    setIsDeleting(true);
    try {
      // Check for admin mode from URL params
      const isAdmin = typeof window !== 'undefined' 
        ? new URLSearchParams(window.location.search).get('admin') === 'true'
        : false;
      
      const url = isAdmin ? '/api/photos/delete?admin=true' : '/api/photos/delete';
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          photoId: photo.id,
          guestIdentifier,
          guestName: parentGuestName || photo.guest_name
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || t("deleteFailed"));
      }

      onPhotoDelete?.(photo.id);
    } catch (error) {
      console.error('[v0] Delete error:', error);
      alert(t("youCanOnlyDeleteYourOwn"));
    } finally {
      setIsDeleting(false);
    }
  };

  const mediaType = getMediaType(photo.url);

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-sm border border-border">
      {/* Image/Video */}
      <button
        onClick={() => onPhotoClick?.(photo)}
        className="aspect-square bg-muted overflow-hidden w-full cursor-pointer hover:opacity-90 transition-opacity relative"
      >
        {mediaType === 'video' ? (
          <>
            <VideoThumbnail src={photo.url} className="w-full h-full" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
                <Play className="w-6 h-6 text-white ml-1" />
              </div>
            </div>
          </>
        ) : (
          <img
            src={photo.url}
            alt="Wedding photo"
            className="w-full h-full object-cover"
          />
        )}
      </button>

      {/* Actions */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
          <div className="flex items-center gap-1 flex-1">
            <button
              onClick={() => onReactionToggle(photo.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                hasReacted
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              <Heart className={`w-5 h-5 ${hasReacted ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">{reactionCount}</span>
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{comments?.length ?? photo.comments_count ?? 0}</span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleDownload}
              title="Download photo"
              className="p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <Download className="w-5 h-5" />
            </button>

            {isOwnPhoto && (
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                title="Delete photo"
                className="p-2 rounded-lg text-muted-foreground hover:bg-red-500/10 hover:text-red-600 transition-colors disabled:opacity-50"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Guest info and timestamp */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {photo.guest_name && (
            <span>{t("sharedBy")} {photo.guest_name}</span>
          )}
          {photo.guest_name && photo.created_at && <span>•</span>}
          {photo.created_at && (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatDistanceToNow(new Date(photo.created_at), { addSuffix: true })}
            </span>
          )}
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="space-y-3 pt-2 border-t border-border">
            {/* Comment List */}
            {!comments ? (
              <div className="text-xs text-muted-foreground text-center py-2">Loading comments...</div>
            ) : comments.length > 0 && (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {comments.map(comment => (
                  <div key={comment.id} className="bg-muted/50 rounded p-2">
                    <p className="text-xs font-medium text-foreground">
                      {comment.guest_name || 'Guest'}
                    </p>
                    <p className="text-xs text-foreground/80 mt-1">
                      {comment.text}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="space-y-2">
              <input
                type="text"
                placeholder={t("yourName") + " (optional)"}
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                ref={textareaRef}
                placeholder={t("addComment")}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={2}
              />
              <button
                type="submit"
                disabled={!commentText.trim()}
                className="w-full px-3 py-2 text-sm bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {t("postComment")}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
