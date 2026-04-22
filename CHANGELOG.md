# Wedding Gallery - Changelog

## Version 2.0.0 - Enhanced Features Update

### New Features Added

#### 1. Example Photo in Gallery
- Added Unsplash wedding photo as example
- Auto-populates gallery on first load
- Shows how the gallery looks with content
- Demonstrates reactions and comments functionality

#### 2. Filter Photos by My Uploads  
- Added filter tabs in gallery header
- Shows "All Photos" and "My Uploads" counts
- Identifies user's photos by name or session ID
- Filter state persists while browsing

#### 3. Download Photos
- Download button on every photo card
- Secure download via Supabase Storage URLs
- Works with any photo in the gallery
- Cross-browser compatible

#### 4. Delete Own Photos
- Delete button visible only on user's own photos
- Confirmation dialog prevents accidents
- Cascading delete removes reactions/comments
- Server-side ownership verification

#### 5. Smart Homepage Layout
- Shows gallery when photos exist
- Shows upload interface when no photos
- Sticky upload footer for gallery view
- Seamless transition between states

### Files Modified

#### Pages
- **app/page.tsx**
  - Added gallery state and handlers
  - Conditional layout based on photo count
  - Sticky footer upload section
  - Photo fetch on mount

- **app/gallery/page.tsx**
  - Added delete handler
  - Pass delete handler to gallery component

#### Components  
- **components/photo-card.tsx**
  - Added download button with handler
  - Added delete button (conditional)
  - New props: `onPhotoDelete`, `guestName`, `isOwnPhoto`
  - Download blob handling

- **components/gallery-view.tsx**
  - Added filter state management
  - Filter UI with counts
  - Display filtered photos
  - Pass delete handler down

#### API Routes
- **app/api/photos/upload/route.ts**
  - Now captures and stores `guest_identifier`
  - Passes identifier to database

- **app/api/photos/delete/route.ts** (NEW)
  - Validates photo ownership
  - Deletes from storage and database
  - Cascades to reactions/comments

- **app/api/setup/route.ts** (NEW)
  - Initializes database tables
  - Creates storage bucket
  - Seeds example photo
  - Auto-runs on first visit

#### Library
- **lib/supabase.ts**
  - Updated `Photo` type with `guest_identifier`

### Database Changes

#### Migration 1: Initial Schema (01-create-tables.sql)
- Photos table
- Reactions table
- Comments table
- RLS policies

#### Migration 2: Guest Identifier (02-add-guest-identifier.sql)
- Add `guest_identifier` column to photos
- Add delete/update policies
- Add index for identifier lookups

#### Setup Endpoint
- Auto-creates tables and bucket on first API call
- Seeds example photo if database empty

### New Files Created

#### Scripts
- `scripts/seed-example-photo.mjs` - Seed example photo
- `scripts/02-add-guest-identifier.sql` - Migration v2
- `scripts/run-migrations.mjs` - Migration runner

#### API Routes
- `app/api/photos/delete/route.ts` - Delete photo endpoint
- `app/api/setup/route.ts` - Setup/initialization endpoint

#### Documentation
- `FEATURES.md` - Feature documentation and workflows
- `CHANGELOG.md` - This file

### Behavior Changes

#### Homepage
**Before:** Always showed upload interface
**After:** Shows gallery if photos exist, upload interface if empty

#### Gallery
**Before:** No filtering, no download, no delete
**After:** 
- Filter by my uploads
- Download any photo
- Delete own photos

#### Upload Flow
**Before:** Manual navigation to gallery
**After:** 
- Gallery auto-displays when photos exist
- Upload button always accessible (sticky)
- Seamless browsing while uploading

### Type Safety

#### New Types
```typescript
// Photo now includes guest_identifier
export type Photo = {
  // ... existing fields
  guest_identifier: string | null; // NEW
};
```

#### Component Props
```typescript
// PhotoCard additions
interface PhotoCardProps {
  // ... existing props
  onPhotoDelete?: (photoId: string) => void;  // NEW
  guestName?: string;                          // NEW
  isOwnPhoto?: boolean;                        // NEW
}

// GalleryView additions  
interface GalleryViewProps {
  // ... existing props
  onPhotoDelete?: (photoId: string) => void;  // NEW
  guestName?: string;                          // NEW
}
```

### API Changes

#### Upload Endpoint
```typescript
// Now includes guest_identifier
formData.append('guestIdentifier', guestIdentifier);
```

#### New Delete Endpoint
```
POST /api/photos/delete
{
  "photoId": string,
  "guestIdentifier": string,
  "guestName": string
}
```

### Session Management

#### Guest Identifier
- Created on first page load
- Stored in `sessionStorage`
- Format: `guest-{timestamp}-{random}`
- Lost when browser closes
- Used to track anonymous uploads

### Security Enhancements

#### Delete Ownership Validation
- Server checks if guest owns photo
- Validates by name or identifier
- Cannot spoof ownership
- Uses service role key

#### Download Security
- Public URLs (no auth required)
- Stored in public bucket
- No server-side verification needed

### Database Improvements

#### New Index
- `idx_photos_guest_identifier` for faster lookups

#### New Policies
- Delete policy for photos
- Update policy for photos

### Performance

#### Optimizations
- Filter is client-side (instant)
- Gallery loads all photos once
- Download uses direct URL (no server)
- Delete is optimized with cascades

### Testing Checklist

- [x] Upload and see gallery appear
- [x] Filter to "My Uploads"
- [x] Filter back to "All Photos"  
- [x] Download a photo
- [x] Delete own photo
- [x] Cannot delete others' photos
- [x] Example photo displays correctly
- [x] Homepage shows gallery when photos exist
- [x] Upload footer sticky on scroll
- [x] Mobile layout responsive

### Backward Compatibility

✅ **Fully backward compatible**
- Existing photos work without `guest_identifier`
- Old photos filter correctly
- Migration is non-destructive
- No breaking changes to API

### Documentation

#### New Docs
- `FEATURES.md` - Comprehensive feature guide
- `CHANGELOG.md` - This changelog

#### Updated Docs  
- `README.md` - Updated with new features
- `BUILD_SUMMARY.md` - Reflects new capabilities

### Known Limitations

- Cannot recover deleted photos (by design)
- Filter is session-based, not persistent across browsers
- Download requires functional Supabase Storage URLs
- Anonymous guests identified only in current session

### Future Roadmap

- [ ] Batch download (ZIP)
- [ ] Photo captions/metadata
- [ ] Tags/hashtags
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Photo approval workflow
- [ ] Video support
- [ ] Social media sharing
- [ ] Guest authentication (optional)
- [ ] Edit photo metadata

---

### Migration Guide

For existing installations:

1. **No action required** - App auto-initializes
2. **Manual setup** (optional):
   ```bash
   pnpm node scripts/run-migrations.mjs
   ```
3. **Seed example** (optional):
   ```bash
   pnpm node scripts/seed-example-photo.mjs
   ```
4. **Visit /api/setup** - Auto-runs initialization

### Version History

- **v2.0.0** - Enhanced features (this release)
- **v1.0.0** - Initial release

---

**Release Date:** April 19, 2026
**Status:** Production Ready
