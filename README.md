# Share the Love - Wedding Guest Photo Gallery

A beautiful, mobile-first web application for wedding guests to upload and share photos. Built with Next.js, Supabase, and Tailwind CSS.

![guest login](guest%20login.png)
![home page](home%20page.png)

## ✨ Features

### Upload Experience

- **Hero Section**: Elegant welcome with couple's names and wedding date
- **Upload Zone**: Large, mobile-friendly upload button optimized for thumb access
- **Image Preview**: Grid showing selected images before uploading
- **Progress Bar**: Visual upload indicator while photos are being uploaded
- **Success State**: Celebratory thank you message after upload completes

### Gallery Experience

- **Responsive Gallery**: Beautiful masonry-style grid layout
- **Heart Reactions**: Simple one-click hearts to react to photos
- **Comments**: Guests can post comments on photos with optional names
- **Real-time Updates**: Changes reflect immediately for all users

## 🎨 Design

- **Mobile-First**: Optimized for mobile devices with accessible touch targets
- **Elegant Typography**: Playfair Display serif for headings, Inter sans-serif for UI
- **Minimalist Palette**: Clean color scheme with high contrast and dark mode support
- **Responsive**: Works perfectly on phones, tablets, and desktops

## 🚀 Quick Start

### 1. Prerequisites

- Supabase project (already connected ✓)
- Node.js and pnpm installed

### 2. Manual Setup Required

Before using the app, you need to create a storage bucket in Supabase:

**In your Supabase dashboard:**

1. Go to **Storage** in the left sidebar
2. Click **Create a new bucket**
3. Name it `photos`
4. **Uncheck** "Private bucket" to make it public
5. Click **Create bucket**

This is a one-time setup. The database tables will be created automatically when the app starts.

### 3. Start the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app!

### 4. Customize Wedding Details

Edit the hero section in `/app/page.tsx`:

```tsx
<HeroSection
  coupleName="Your Names" // Change this
  weddingDate="Your Date" // And this
/>
```

## 📁 Project Structure

```
app/
├── page.tsx                 # Upload page
├── gallery/
│   └── page.tsx            # Gallery view page
├── api/
│   ├── photos/
│   │   └── upload/route.ts # Photo upload endpoint
│   ├── photos/route.ts     # Fetch photos endpoint
│   ├── reactions/route.ts  # Like/reaction endpoint
│   └── comments/route.ts   # Comments endpoint
└── layout.tsx              # Root layout with fonts

components/
├── hero-section.tsx        # Welcome header
├── upload-zone.tsx         # Upload button
├── image-preview.tsx       # Preview grid
├── progress-bar.tsx        # Upload progress
├── success-state.tsx       # Thank you modal
├── photo-card.tsx          # Individual photo with reactions/comments
└── gallery-view.tsx        # Gallery grid layout

lib/
├── supabase.ts            # Supabase client & types
├── supabase-setup.ts      # Database initialization
└── storage-setup.ts       # Storage bucket setup
```

## 🗄️ Database Schema

### Tables

- **photos**: Stores photo metadata (URL, guest name, timestamps)
- **reactions**: Stores heart reactions (unique per photo per guest)
- **comments**: Stores guest comments on photos

### Access

- No authentication required for guests
- Session-based reaction tracking (prevents duplicate reactions)
- RLS (Row Level Security) enabled for all tables with public access policies

## 🎯 Mobile Optimization

The app is optimized for mobile with:

- **Large Touch Targets**: All buttons are 44px+ for easy tapping
- **Bottom Action Buttons**: Upload button positioned for thumb reach
- **Full-Screen Gallery**: Photos scale responsively
- **Mobile Camera**: File input supports device camera capture
- **Touch-Friendly Forms**: Large input fields and buttons

## 🛠️ Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4, custom design tokens
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Icons**: Lucide React
- **Fonts**: Playfair Display (headings), Inter (UI)

## 📝 Customization

### Change Colors

Edit the design tokens in `/styles/globals.css`:

```css
:root {
  --primary: oklch(0.205 0 0); /* Main color */
  --primary-foreground: oklch(0.985 0 0);
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  /* ... more tokens */
}
```

### Change Fonts

Update imports in `/app/layout.tsx`:

```tsx
import { YourFont } from "next/font/google";

const yourFont = YourFont({
  subsets: ["latin"],
  variable: "--font-serif", // or '--font-sans'
});
```

### Add More Photo Fields

Extend the `Photo` type in `/lib/supabase.ts` and update the database schema.

## 🚀 Deployment

Deploy to Vercel with one click:

1. Push your code to GitHub
2. Import the repo in Vercel
3. Vercel automatically detects Next.js
4. Environment variables are already set (from Supabase integration)
5. Deploy!

## 🐛 Troubleshooting

### Photos not uploading

- ✓ Verify `photos` bucket exists in Supabase Storage
- ✓ Ensure bucket is set to **public** (not private)
- ✓ Check browser console for errors (F12)

### Comments/reactions not working

- ✓ Ensure database tables exist (should auto-create)
- ✓ Check Supabase dashboard for RLS policies
- ✓ Verify environment variables are set

### Images not showing

- ✓ Confirm storage bucket is public
- ✓ Check the signed URL generation in upload API
- ✓ Clear browser cache if needed

## 📱 Example Guest Flow

1. Guest visits the site
2. See the "Share the Love" header with your names
3. Tap "Upload Photos" button
4. Select multiple photos from device
5. Optionally add their name
6. Tap "Submit" to upload
7. See success message
8. Tap "View the Gallery" or navigate to gallery
9. Browse all uploaded photos
10. Heart ❤️ their favorite photos
11. Leave comments on photos

## 🎁 Features to Consider

- **Slideshow**: Add auto-play slideshow mode
- **Filters**: Add date range or guest name filters
- **Download**: Let guests download their uploaded photos
- **Share**: Share gallery via QR code or link
- **Favorites**: Guests can star their own uploads
- **Albums**: Organize photos by moments (ceremony, reception, etc.)

## 📄 License

Built with love for weddings everywhere! ❤️

---

**Need help?** Check the SETUP.md file for detailed configuration instructions.
