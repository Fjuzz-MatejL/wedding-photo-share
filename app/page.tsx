"use client";

import { useState, useEffect, useRef } from "react";
import { HeroSection } from "@/components/hero-section";
import { NameEntryModal } from "@/components/name-entry-modal";
import { GalleryView } from "@/components/gallery-view";
import { FloatingUploadButton } from "@/components/floating-upload-button";
import { UploadModal } from "@/components/upload-modal";
import type { Photo, Comment } from "@/lib/supabase";

export default function Home() {
  const [guestName, setGuestName] = useState("");
  const [guestIdentifier] = useState(() => {
    let identifier =
      typeof window !== "undefined" ? sessionStorage.getItem("guestId") : null;
    if (!identifier) {
      identifier = `guest-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      if (typeof window !== "undefined") {
        sessionStorage.setItem("guestId", identifier);
      }
    }
    return identifier;
  });

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [comments, setComments] = useState<{ [key: string]: Comment[] }>({});
  const [reactions, setReactions] = useState<{ [key: string]: boolean }>({});
  const [isLoadingGallery, setIsLoadingGallery] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const fetchedCommentsRef = useRef<Set<string>>(new Set());

  const fetchCommentsForPhoto = async (photoId: string) => {
    if (fetchedCommentsRef.current.has(photoId)) return;
    fetchedCommentsRef.current.add(photoId);
    try {
      const response = await fetch(`/api/comments?photoId=${photoId}`);
      const data = await response.json();
      setComments((prev) => ({ ...prev, [photoId]: data.comments || [] }));
    } catch (error) {
      console.error("[v0] Error fetching comments:", error);
    }
  };

  // Fetch photos on mount
  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const response = await fetch("/api/photos");
        const data = await response.json();
        setPhotos(data.photos || []);
      } catch (error) {
        console.error("[v0] Error fetching photos:", error);
      } finally {
        setIsLoadingGallery(false);
      }
    };

    fetchPhotos();
  }, []);

  const handleReactionToggle = async (photoId: string) => {
    try {
      const response = await fetch("/api/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          photoId,
          guestIdentifier,
          action: "like",
        }),
      });

      if (!response.ok) throw new Error("Failed to toggle reaction");

      setReactions((prev) => ({
        ...prev,
        [photoId]: !prev[photoId],
      }));

      setPhotos((prev) =>
        prev.map((photo) => {
          if (photo.id === photoId) {
            const newCount = reactions[photoId] ? -1 : 1;
            return {
              ...photo,
              reactions_count: (photo.reactions_count || 0) + newCount,
            };
          }
          return photo;
        }),
      );
    } catch (error) {
      console.error("[v0] Error toggling reaction:", error);
    }
  };

  const handleCommentAdd = async (
    photoId: string,
    name: string,
    text: string,
  ) => {
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          photoId,
          guestName: name,
          guestIdentifier,
          text,
        }),
      });

      if (!response.ok) throw new Error("Failed to add comment");

      const data = await response.json();

      setComments((prev) => ({
        ...prev,
        [photoId]: [...(prev[photoId] || []), data.comment],
      }));

      setPhotos((prev) =>
        prev.map((photo) => {
          if (photo.id === photoId) {
            return {
              ...photo,
              comments_count: (photo.comments_count || 0) + 1,
            };
          }
          return photo;
        }),
      );
    } catch (error) {
      console.error("[v0] Error adding comment:", error);
    }
  };

  const handlePhotoDelete = (photoId: string) => {
    setPhotos((prev) => prev.filter((photo) => photo.id !== photoId));
    setComments((prev) => {
      const updated = { ...prev };
      delete updated[photoId];
      return updated;
    });
    fetchedCommentsRef.current.delete(photoId);
  };

  const handleUploadSuccess = (count: number) => {
    // Refresh photos after upload
    const fetchPhotos = async () => {
      try {
        const response = await fetch("/api/photos");
        const data = await response.json();
        setPhotos(data.photos || []);
      } catch (error) {
        console.error("[v0] Error refreshing photos:", error);
      }
    };

    fetchPhotos();
  };

  const handleNameSubmit = (name: string) => {
    setGuestName(name);
  };

  // Show name entry modal if no guest name has been entered
  if (!guestName) {
    return (
      <main className="min-h-screen bg-background">
        <HeroSection
          coupleName={process.env.NEXT_PUBLIC_COUPLE_NAMES}
          weddingDate={process.env.NEXT_PUBLIC_WEDDING_DATE}
        />
        <NameEntryModal onNameSubmit={handleNameSubmit} />
      </main>
    );
  }

  // Show gallery with floating upload button once name is entered
  return (
    <main className="min-h-screen bg-background">
      <HeroSection
        coupleName={process.env.NEXT_PUBLIC_COUPLE_NAMES}
        weddingDate={process.env.NEXT_PUBLIC_WEDDING_DATE}
      />

      {/* Gallery Section */}
      <GalleryView
        photos={photos}
        reactions={reactions}
        comments={comments}
        onReactionToggle={handleReactionToggle}
        onCommentAdd={handleCommentAdd}
        onPhotoDelete={handlePhotoDelete}
        onFetchComments={fetchCommentsForPhoto}
        guestIdentifier={guestIdentifier}
        guestName={guestName}
        isLoading={isLoadingGallery}
      />

      {/* Floating Upload Button */}
      <FloatingUploadButton
        onClick={() => setShowUploadModal(true)}
        disabled={false}
      />

      {/* Upload Modal */}
      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        guestName={guestName}
        guestIdentifier={guestIdentifier}
        onUploadSuccess={handleUploadSuccess}
      />
    </main>
  );
}
