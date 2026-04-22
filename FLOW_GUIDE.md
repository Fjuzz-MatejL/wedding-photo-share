# Wedding Gallery App - User Flow Guide

## New Application Flow

The wedding gallery has been completely restructured with a more elegant and intuitive user experience.

### 1. Guest Name Entry (First Visit)

**What Happens:**
- Guest arrives at the app
- A beautiful modal appears asking for their name
- They enter their name and click "Continue to Gallery"
- Their name is saved for the entire session

**UI Elements:**
- Centered modal with "Welcome" header
- Text input field for name
- "Continue to Gallery" button
- Helper text: "Your name will be associated with photos you upload"

**Why This Flow:**
- Personalizes the experience
- Associates all uploads and comments with the guest
- Prevents anonymous uploads
- Simple one-step onboarding

---

## 2. Gallery View (Main Interface)

**What Happens:**
- After entering name, guest sees the wedding gallery
- All photos are displayed in a responsive masonry grid
- Guest can see reactions and comments on each photo
- A floating upload button appears in the bottom-right corner

**UI Elements:**
- **Hero Section** - "Share the Love" with couple info
- **Gallery Grid** - All photos with thumbnails
- **Photo Cards** - Each photo shows:
  - Image
  - Like count
  - Comment count
  - Download button (⬇️)
  - Delete button (🗑️) - only if it's their photo
- **Filter Tabs** - "All Photos" vs "My Uploads"
- **Floating Button** - Large "+" button (bottom-right corner)

### 2a. Interacting with Photos

**Like a Photo:**
- Click the heart icon
- Count updates instantly
- Your reaction is saved for this session

**Comment on a Photo:**
- Click comment icon
- Modal expands to show comment form
- Enter optional name and comment text
- Click "Post Comment"
- Comment appears instantly

**Download a Photo:**
- Click the download icon (⬇️)
- Photo downloads to device
- Works on mobile and desktop

**Delete Your Photo:**
- Only shows on photos YOU uploaded
- Click trash icon (🗑️)
- Confirm deletion
- Photo is removed immediately
- All reactions and comments deleted too

**Filter Your Uploads:**
- Click "My Uploads" tab
- See only photos you've uploaded
- Tab shows your upload count
- Click "All Photos" to go back

---

## 3. Upload New Photos

**What Happens:**
- Guest clicks the floating "+" button in bottom-right
- Upload modal opens
- Guest selects photos from device
- Photos are previewed
- Guest can remove any before uploading
- Click "Upload" to submit

**Upload Modal Features:**
- **Photo Selection** - Click to open file picker
- **Drag & Drop** - Drag files into the zone
- **Preview Grid** - See all selected photos
- **Remove Option** - Click X on preview to remove
- **Progress Bar** - See upload progress
- **Success** - Auto-closes after upload completes

**What Happens After Upload:**
- Modal closes automatically
- New photos appear at the top of gallery
- Your name is associated with the uploads
- Photos are immediately available for others to react/comment

---

## Complete User Journey

```
1. ENTRY
   ↓
   Guest visits URL
   ↓
   Modal: "Enter your name" appears
   ↓
   Guest enters name → Clicks "Continue"
   
2. BROWSING
   ↓
   Gallery loads with all wedding photos
   ↓
   Guest can:
   ├─ View photos
   ├─ Like photos (heart icon)
   ├─ Comment on photos (comment icon)
   ├─ Download photos (download icon)
   ├─ Delete own photos (trash icon)
   └─ Filter own uploads (tab button)

3. UPLOADING
   ↓
   Guest clicks "+" button (bottom-right)
   ↓
   Upload modal opens
   ↓
   Guest selects photos
   ↓
   Guest clicks "Upload"
   ↓
   Modal closes
   ↓
   New photos appear in gallery
   ↓
   Others can react/comment immediately

4. SHARING
   ↓
   All other guests can:
   ├─ See the guest's new photos
   ├─ React with likes
   ├─ Comment with appreciation
   ├─ Download favorites
   └─ Know who uploaded them
```

---

## New Components

### NameEntryModal
- First-time modal for entering guest name
- Elegant design with backdrop blur
- Auto-focuses input field
- Enter key works to submit

### FloatingUploadButton
- Fixed position in bottom-right corner
- Large circular button with "+" icon
- Accessible on mobile (thumb-reach)
- Hover effects and visual feedback

### UploadModal
- Full-screen modal for uploading photos
- File selector with drag-drop support
- Image preview grid with remove buttons
- Progress bar during upload
- Auto-closes on success

---

## Key Changes from Previous Version

| Feature | Old | New |
|---------|-----|-----|
| Name Entry | Optional on upload | Required upfront |
| Gallery Access | Separate page | Same page, always visible |
| Upload Button | Sticky footer | Floating button (bottom-right) |
| Upload Interface | Full page | Modal overlay |
| Navigation | Gallery page link | No navigation needed |
| User Flow | Upload-first or Gallery | Name → Gallery → Upload |

---

## Design Principles

1. **Name-First Approach** - Personalizes everything upfront
2. **Gallery-Centric** - Photos are always the focus
3. **Floating Button** - Easy access, never blocking content
4. **Modal Uploads** - Non-intrusive, can upload anytime
5. **Instant Feedback** - All actions update immediately
6. **Mobile-Optimized** - Button placement for thumb reach
7. **Elegant Interactions** - Smooth transitions and effects

---

## Mobile Optimization

- **Name Modal** - Full-screen on mobile, centered on desktop
- **Gallery** - Responsive grid (1-3 columns)
- **Floating Button** - Perfect thumb reach in bottom-right
- **Upload Modal** - Scrollable on small screens
- **Filters** - Stack vertically on mobile

---

## Accessibility

- ✅ Semantic HTML
- ✅ ARIA labels on buttons
- ✅ Keyboard navigation
- ✅ Focus management in modals
- ✅ Color contrast compliant
- ✅ Touch targets 44px+ on mobile

---

## Session Management

- **Guest ID** - Created automatically, stored in sessionStorage
- **Guest Name** - Entered once, used throughout session
- **Fresh Session** - Each browser tab/window is separate
- **Persistence** - Name resets on page refresh (optional to change)

---

## Next Steps for Users

1. **Share the Link** - Send gallery URL to all guests
2. **Guests Enter Names** - First thing they do
3. **Guests Browse** - See existing photos, react, comment
4. **Guests Upload** - Add their own photos anytime
5. **Celebrate** - Everyone shares memories together

---

## Technical Features

- Real-time reaction counts
- Instant comment posting
- Photo deletion with ownership validation
- Download-to-device functionality
- Filter own uploads
- Responsive image grid
- Session-based guest identification
- Zero authentication needed
