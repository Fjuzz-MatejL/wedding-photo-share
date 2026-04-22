# Wedding Photo Gallery - Setup Guide

## Prerequisites

1. **Supabase Project** - Already connected ✓
2. **Database Tables** - Will be created automatically on first request
3. **Storage Bucket** - Need to create manually

## Manual Setup Steps

### 1. Create Supabase Storage Bucket

Since you can't run SQL directly in the browser, follow these steps:

1. Go to your Supabase project dashboard at https://app.supabase.com
2. Navigate to **Storage** in the left sidebar
3. Click **Create a new bucket**
4. Name it `photos`
5. Uncheck "Private bucket" to make it public
6. Click **Create bucket**

### 2. Create Database Tables

If the tables don't exist yet, they'll be created automatically. However, you can also manually run the SQL:

```sql
-- Create photos table
CREATE TABLE IF NOT EXISTS photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  storage_path TEXT NOT NULL,
  url TEXT NOT NULL,
  guest_name TEXT,
  upload_count INT DEFAULT 0
);

-- Create reactions table
CREATE TABLE IF NOT EXISTS reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  photo_id UUID NOT NULL REFERENCES photos(id) ON DELETE CASCADE,
  guest_identifier TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(photo_id, guest_identifier)
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  photo_id UUID NOT NULL REFERENCES photos(id) ON DELETE CASCADE,
  guest_name TEXT,
  guest_identifier TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public access
CREATE POLICY "Allow public insert on photos" ON photos FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select on photos" ON photos FOR SELECT USING (true);
CREATE POLICY "Allow public insert on reactions" ON reactions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select on reactions" ON reactions FOR SELECT USING (true);
CREATE POLICY "Allow public insert on comments" ON comments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select on comments" ON comments FOR SELECT USING (true);
```

To run this SQL:

1. Go to **SQL Editor** in Supabase
2. Click **New query**
3. Paste the SQL above
4. Click **Run**

## Features

✅ **Hero Section** - Elegant welcome with couple's names and wedding date
✅ **Upload Zone** - Large, mobile-friendly upload button (thumb-reachable)
✅ **Image Preview** - Grid showing selected images before upload
✅ **Progress Bar** - Visual upload progress indicator
✅ **Success State** - Thank you message after successful upload
✅ **Gallery View** - Responsive grid layout of all photos
✅ **Heart Reactions** - Simple like button for photos
✅ **Comments** - Guests can post comments on photos with optional names
✅ **Mobile-First** - Fully optimized for mobile devices
✅ **Elegant Design** - Serif headings (Playfair Display) + clean sans-serif UI

## Fonts Used

- **Headings**: Playfair Display (serif, elegant)
- **UI**: Inter (sans-serif, modern)

## Color Scheme

The app uses a minimalist color palette with:

- Clean whites and grays
- Subtle primary accent color
- High contrast for accessibility
- Dark mode support

## Customization

To customize the wedding details, edit the values in `/app/page.tsx`:

```tsx
<HeroSection
  coupleName="Emanuele & Thivya" // Change couple names here
  weddingDate="April 24, 2026" // Change wedding date here
/>
```

## Troubleshooting

### Photos not uploading

- Check that the `photos` storage bucket exists in Supabase
- Verify bucket permissions are set to public
- Check browser console for error messages

### Comments/reactions not saving

- Ensure database tables exist (see SQL setup above)
- Check that RLS policies are enabled
- Verify Supabase credentials in environment variables

### Images not displaying

- Confirm the `photos` bucket is public
- Check that storage path is correctly formatted in database
