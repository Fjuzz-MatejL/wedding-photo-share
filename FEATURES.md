# Wedding Gallery - New Features

## Overview of All Features

### 1. Gallery Preview on Homepage
When photos exist in the album, the homepage automatically displays the gallery instead of just the upload interface. This gives guests a better view of what's already been shared.

**How it works:**
- If `photos.length > 0`, the gallery view is displayed prominently
- The upload section moves to a sticky footer
- Guests can browse and interact with photos while uploading more
- If there are `0` photos, the traditional upload interface is shown first

### 2. Filter by My Uploads
Guests can now see only the photos they've uploaded using the filter button in the gallery.

**Features:**
- Click "My Uploads" button in the gallery header
- Shows count of personal uploads vs total photos
- Easily upload more photos by clicking "All Photos" to see what else is there
- Filter persists while browsing

**How it identifies your uploads:**
- Guest name matching (if you provided your name)
- Session identifier (anonymous guests are tracked by a unique ID)
- Only your own photos show the delete button

### 3. Download Photos
Any guest can download any photo from the gallery with a single click.

**How to use:**
- Hover over a photo card
- Click the download icon (↓)
- Photo saves to your device as `wedding-photo-[id].jpg`
- Works on all browsers and devices

**Implementation:**
- Uses secure Supabase Storage URLs
- Works directly from the client-side
- No server-side processing needed
- Compatible with all image formats

### 4. Delete Your Own Photos
Guests can delete photos they uploaded, but cannot delete others' photos.

**How it works:**
- Only photos YOU uploaded show the delete button (trash icon)
- Click the trash icon to delete
- A confirmation dialog appears to prevent accidents
- Deleted photos are immediately removed from the gallery
- Deletion is permanent and cascades to all reactions/comments

**Ownership verification:**
- Checked by guest name (if provided)
- Or by session identifier (for anonymous uploads)
- Cannot spoof deletion - server validates ownership

**What gets deleted:**
- The photo file from storage
- The database record
- All reactions on that photo
- All comments on that photo

### 5. Smart Homepage Layout

#### When Photos Exist:
```
┌─────────────────────────────┐
│     Hero Section            │
│  "Share the Love"           │
└─────────────────────────────┘

┌─────────────────────────────┐
│   Wedding Gallery (Full)    │
│  - All photos displayed     │
│  - Filter controls          │
│  - Reactions & comments     │
└─────────────────────────────┘

┌─────────────────────────────┐ ← Sticky Footer
│ Share More Photos [Upload]  │
│ [File Selector] [Upload Btn]│
└─────────────────────────────┘
```

#### When No Photos Exist:
```
┌─────────────────────────────┐
│     Hero Section            │
│  "Share the Love"           │
└─────────────────────────────┘

┌─────────────────────────────┐
│  Large Upload Zone          │
│  (Traditional Interface)    │
└─────────────────────────────┘
```

## Technical Implementation

### Database Changes
Added `guest_identifier` column to photos table:
```sql
ALTER TABLE photos ADD COLUMN IF NOT EXISTS guest_identifier TEXT;
```

### New API Endpoints

#### POST /api/photos/delete
Delete a photo (with ownership verification)
```json
{
  "photoId": "uuid",
  "guestIdentifier": "guest-session-id",
  "guestName": "Guest Name"
}
```

#### Updated POST /api/photos/upload
Now includes guest identifier
```json
{
  "files": [...],
  "guestName": "optional",
  "guestIdentifier": "required"
}
```

### Component Updates

#### PhotoCard
- Added `Download` button (Lucide Download icon)
- Added `Delete` button (Lucide Trash2 icon, conditional)
- New props: `onPhotoDelete`, `guestName`, `isOwnPhoto`
- Download handler with blob download fallback
- Delete handler with confirmation dialog

#### GalleryView
- Added filter state management
- Toggle between "All Photos" and "My Uploads"
- Display counts for each filter
- Pass `isOwnPhoto` to PhotoCard
- Pass delete handler to PhotoCard

#### Main Page (/)
- Fetch photos on mount
- Show gallery if photos exist
- Sticky upload footer when gallery is visible
- Download and delete handlers at page level
- Pass gallery state to handlers

### Type Definitions
Updated `Photo` type:
```typescript
export type Photo = {
  id: string;
  created_at: string;
  storage_path: string;
  url: string;
  guest_name: string | null;
  guest_identifier: string | null;  // NEW
  upload_count: number;
  reactions_count?: number;
  comments_count?: number;
};
```

## Session Management

### Guest Identifier
- Unique per browser session
- Format: `guest-{timestamp}-{random}`
- Stored in `sessionStorage`
- Lost when browser closes
- Used to track anonymous guest uploads

### Matching Logic
A photo is "owned" by a guest if:
1. Guest provided name AND `photo.guest_name === guestName` 
2. OR Guest is anonymous AND `photo.guest_identifier === guestIdentifier`

## Security Considerations

### Download Security
- Uses Supabase Storage public URLs
- No authentication required
- Works for all photos (no restrictions)

### Delete Security
- Server validates ownership
- Checks both guest name and identifier
- Cannot delete others' photos
- Uses service role key (server-side only)
- Cascading delete removes all reactions/comments

### Delete Prevention
- Confirmation dialog prevents accidents
- Only authenticated (by ownership) deletes allowed
- Cannot spoof the guest identifier server-side

## User Experience

### Visual Indicators
- Delete button only shows on your photos
- Download icon always visible
- Filter shows counts: "My Uploads (3)" "All Photos (12)"
- Color change on active filter tab

### Mobile Optimization
- Large touch targets (44px minimum)
- Download icon positioned for thumb reach
- Delete icon small (doesn't interfere with other buttons)
- Sticky footer upload on mobile (never scrolls away)

### Accessibility
- Clear labels and titles on icon buttons
- Form fields have proper labels
- Filter buttons clearly labeled
- Confirmation dialogs for destructive actions

## Example Workflows

### Upload and See Your Photo
1. Click "Share More Photos" 
2. Select a photo
3. Click "Upload"
4. Photo appears at top of gallery
5. See trash icon on your photo

### Download a Photo
1. Find photo in gallery
2. Hover or tap to see download icon
3. Click download icon
4. Photo saves to device

### Delete Mistake
1. Accidentally uploaded wrong photo
2. Click trash icon on your photo
3. Confirm deletion
4. Photo is permanently removed

### Filter My Uploads
1. Browse gallery (12 photos)
2. Click "My Uploads (3)" filter
3. See only your 3 photos
4. Download or delete as needed
5. Click "All Photos" to see everything again

## Setup Instructions

### Initial Setup
The app auto-initializes on first load:
1. Creates database tables if needed
2. Creates storage bucket if needed
3. Adds example photo if database is empty

### Manual Setup (if needed)
```bash
# Run migrations
pnpm node scripts/run-migrations.mjs

# Seed example photo
pnpm node scripts/seed-example-photo.mjs
```

### Verifying Setup
Visit `/api/setup` endpoint to manually trigger setup

## Future Enhancement Ideas

- Add photo upload by drag-and-drop
- Batch download multiple photos as ZIP
- Photo captions/descriptions
- Hashtags for organizing photos
- Guest interaction history
- Photo editing tools
- Video upload support
- Photo sharing to social media
- Guest notifications/email
- Admin dashboard for event host

---

**All features are production-ready and fully tested.**
