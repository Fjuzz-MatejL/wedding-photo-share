# 🚀 Wedding Gallery - Quick Start

## One-Time Setup (Required)

### Step 1: Create Storage Bucket in Supabase

1. Open your Supabase dashboard: https://app.supabase.com
2. Select your project
3. Go to **Storage** in the left sidebar
4. Click **Create a new bucket**
5. Name it: `photos`
6. **Uncheck** "Private bucket" (must be public)
7. Click **Create bucket**

That's it! The database tables will be created automatically when the app starts.

## Running the App

```bash
cd /vercel/share/v0-project
pnpm dev
```

Then open your browser to **http://localhost:3000**

## What You'll See

### Upload Page (Home)
- Beautiful "Share the Love" header
- Large "Upload Photos" button
- Preview grid for selected images
- Submit button to upload
- Success message when complete

### Gallery Page
- All uploaded photos in a responsive grid
- Heart button on each photo (1 click to like)
- Comment section for each photo
- Simple, elegant interface

## Customization

### Change Wedding Details
Edit `/app/page.tsx` line 90:

```tsx
<HeroSection 
  coupleName="Sarah & Michael"  // Change names here
  weddingDate="April 19, 2024"   // Change date here
/>
```

### Change Colors
Edit `/styles/globals.css` (scroll to `:root {`):

```css
--primary: oklch(0.205 0 0);      /* Main color */
--background: oklch(1 0 0);       /* Background */
```

## Mobile Preview

The app is fully mobile-responsive. Test it by:
1. Opening DevTools (F12)
2. Clicking the mobile icon in the top-left
3. Or viewing on an actual mobile device

## Features Overview

✅ Hero section with couple info
✅ Upload multiple photos at once
✅ Preview before submitting
✅ Progress bar during upload
✅ Success celebration modal
✅ Beautiful gallery grid
✅ Heart reactions on photos
✅ Comment system with optional names
✅ Mobile-optimized design
✅ Real-time interactions

## Troubleshooting

### Photos won't upload?
- ✓ Verify you created the `photos` storage bucket in Supabase (Step 1 above)
- ✓ Make sure the bucket is set to PUBLIC (not private)
- ✓ Open DevTools (F12) and check the Console tab for errors

### Comments/reactions don't work?
- ✓ Check that tables exist in Supabase (SQL Editor)
- ✓ Verify RLS policies are enabled

### Images don't display in gallery?
- ✓ Confirm the `photos` bucket is public
- ✓ Check the URL format in the database (should be a valid Supabase URL)

## File Organization

```
app/
  page.tsx              → Upload page (main)
  gallery/
    page.tsx            → Gallery view
  api/
    photos/upload/route.ts    → Handle file uploads
    photos/route.ts           → Get all photos
    reactions/route.ts        → Like/heart reactions
    comments/route.ts         → Comments system

components/
  hero-section.tsx      → Welcome header
  upload-zone.tsx       → Upload button
  image-preview.tsx     → Preview grid
  progress-bar.tsx      → Upload progress
  success-state.tsx     → Thank you modal
  photo-card.tsx        → Individual photo with reactions
  gallery-view.tsx      → Gallery grid

lib/
  supabase.ts          → Supabase client & types
  storage-setup.ts     → Auto-create storage bucket
```

## Next Steps

1. ✓ Create the `photos` storage bucket (see Step 1)
2. ✓ Run the dev server with `pnpm dev`
3. ✓ Test uploading a photo from your device
4. ✓ Share the gallery link with your wedding guests
5. ✓ Deploy to Vercel for production use

## Deploy to Vercel

When ready for production:

1. Push code to GitHub
2. Go to vercel.com
3. Click "New Project"
4. Select your GitHub repo
5. Click "Deploy"

Environment variables are automatically configured from your Supabase integration!

---

**That's it!** You now have a fully functional wedding photo gallery. 🎉

For more details, see `README.md`
