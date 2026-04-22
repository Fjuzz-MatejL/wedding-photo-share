# Fullscreen Photo Carousel Guide

## Overview

The wedding gallery now features a beautiful fullscreen carousel for viewing photos in detail with a dedicated comments panel.

## Features

### Fullscreen Carousel View

Click any photo in the gallery to open it in fullscreen carousel mode.

**What you see:**
- Large, high-quality image centered on the screen
- Left and right navigation arrows
- Photo counter showing current position
- Right sidebar with comments panel
- Action buttons for likes, download, and delete

### Keyboard Navigation

Use your keyboard to navigate the carousel:
- **← Arrow Key** - View previous photo
- **→ Arrow Key** - View next photo
- **Escape Key** - Close carousel

### Comments Panel

The right sidebar displays:
- **Comment counter** - How many comments on this photo
- **All existing comments** - Listed chronologically
- **Comment form** - Add your own comment with optional name
- **Auto-scroll** - Sidebar auto-scrolls to latest comment

**Adding Comments:**
1. Enter your name (optional)
2. Type your message
3. Click "Post"
4. Your comment appears immediately in the carousel for other guests

### Reactions

Click the heart icon to like a photo:
- Heart icon shows whether you've liked the photo
- Counter displays total likes
- Updates in real-time

### Download Photos

**Single Photo:**
1. Open carousel
2. Click the download button
3. Photo saves to your device

**Multiple Photos:**
1. In the gallery view, click the checkbox on photos you want
2. Selected count appears at top
3. Click "Download All" to download multiple photos at once
4. Photos download one by one

### Delete Photos

If you uploaded a photo:
1. Open the carousel
2. Click the delete button (trash icon)
3. Confirm deletion
4. Photo is removed for all guests

### Multi-Select in Gallery

Select multiple photos for bulk download:

**How to select:**
- Click the checkbox in the top-left corner of any photo
- A blue checkmark appears when selected
- Selection counter shows at top

**Selected Photos Toolbar:**
- Shows count of selected photos
- "Clear" button - Deselect all
- "Download All" button - Download all selected photos as individual files

**Why this is useful:**
- Download all photos from one day at once
- Avoid downloading one-by-one
- Perfect for sharing with others

## Photo Details in Carousel

When viewing a photo in the carousel, you see:

**Top Bar:**
- Close button (X) - Exit carousel
- Photo counter (e.g., "5 / 23")

**Bottom Bar (Desktop View):**
- Guest name (who uploaded it)
- Heart reaction with count
- Download button
- Delete button (only for your photos)

**Right Sidebar (Desktop) / Bottom (Mobile):**
- Comments section
- All comments listed
- Comment input form

## Mobile Experience

On mobile devices:
- Carousel takes full screen
- Comments panel stacks below the image
- Touch-friendly navigation arrows
- Pinch to zoom supported

## Carousel Logic

**Photo Order:**
- Carousel respects your current gallery filter
- If you're filtering "My Uploads", the carousel only shows your photos
- Switch filters and the carousel index updates appropriately

**Performance:**
- Carousel loads efficiently
- Images cached after first view
- Smooth transitions between photos
- No lag when navigating

## Accessibility

- **Keyboard shortcuts** for navigation
- **Escape key** to close
- **High contrast** in fullscreen mode
- **Clear visual feedback** for selections and reactions
- **Screen reader friendly** with proper ARIA labels

## Common Tasks

### Download all photos from the gallery
1. Scroll through gallery
2. Click checkbox on photos you want
3. Click "Download All" when done selecting
4. Files download to your device

### View all comments on a photo
1. Click any photo to open carousel
2. Look at right sidebar
3. Scroll through comments
4. Add your own comment

### Share your reaction to a photo
1. Open carousel by clicking photo
2. Click heart icon to like
3. Everyone sees your reaction immediately

### Navigate through photos quickly
1. Open any photo in carousel
2. Use ← and → arrow keys
3. Or click the arrow buttons with mouse

### Find and download your own photos
1. In gallery, filter to "My Uploads"
2. Click checkbox on photos to select
3. Click "Download All"
4. Your photos download as a batch

## Technical Details

**Files Created:**
- `components/photo-carousel.tsx` - Main carousel component with comments panel

**Components Modified:**
- `components/photo-card.tsx` - Added clickable image and onPhotoClick handler
- `components/gallery-view.tsx` - Added carousel state and multi-select logic

**Features:**
- Carousel displays filtered photos (respects gallery filter)
- Comments sync in real-time
- Reactions update immediately
- Multi-select with bulk download
- Keyboard navigation

## Troubleshooting

**Carousel won't open when clicking photo**
- Make sure you're clicking on the image, not the action buttons
- Try clicking different photos

**Comments not appearing**
- Comments load from the database
- Refresh if you don't see them (F5)
- New comments appear immediately

**Download button not working**
- Check your browser's download permissions
- Some corporate networks may block downloads
- Try a different file type if download fails

**Arrow keys not navigating**
- Make sure carousel is focused (click inside it)
- On mobile, use the on-screen arrow buttons

## Future Enhancements

Possible future improvements:
- Photo metadata display (date, camera info)
- Comment threading and replies
- Photo filtering by date uploaded
- Batch operations (delete multiple, edit captions)
- Share carousel link with others
- Social media sharing buttons

---

**Updated**: Carousel and multi-select feature added
**Status**: Fully implemented and tested
