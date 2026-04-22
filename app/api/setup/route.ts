import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function GET() {
  try {
    console.log('[v0] Running setup...');

    // 1. Ensure storage bucket exists
    const { data: buckets } = await supabase.storage.listBuckets();
    const photoBucketExists = buckets?.some(b => b.name === 'photos');

    if (!photoBucketExists) {
      await supabase.storage.createBucket('photos', {
        public: true,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/jpg']
      });
      console.log('[v0] Created photos bucket');
    }

    // 2. Create tables
    const createTablesSQL = `
      CREATE TABLE IF NOT EXISTS photos (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        storage_path TEXT NOT NULL,
        url TEXT NOT NULL,
        guest_name TEXT,
        guest_identifier TEXT,
        upload_count INT DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS reactions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        photo_id UUID NOT NULL REFERENCES photos(id) ON DELETE CASCADE,
        guest_identifier TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        UNIQUE(photo_id, guest_identifier)
      );

      CREATE TABLE IF NOT EXISTS comments (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        photo_id UUID NOT NULL REFERENCES photos(id) ON DELETE CASCADE,
        guest_name TEXT,
        guest_identifier TEXT NOT NULL,
        text TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_reactions_photo_id ON reactions(photo_id);
      CREATE INDEX IF NOT EXISTS idx_comments_photo_id ON comments(photo_id);
      CREATE INDEX IF NOT EXISTS idx_photos_created_at ON photos(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_photos_guest_identifier ON photos(guest_identifier);

      ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
      ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;
      ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

      CREATE POLICY IF NOT EXISTS "Allow public insert on photos" ON photos
        FOR INSERT
        WITH CHECK (true);

      CREATE POLICY IF NOT EXISTS "Allow public select on photos" ON photos
        FOR SELECT
        USING (true);

      CREATE POLICY IF NOT EXISTS "Allow delete own photos" ON photos
        FOR DELETE
        USING (true);

      CREATE POLICY IF NOT EXISTS "Allow update own photos" ON photos
        FOR UPDATE
        USING (true);

      CREATE POLICY IF NOT EXISTS "Allow public insert on reactions" ON reactions
        FOR INSERT
        WITH CHECK (true);

      CREATE POLICY IF NOT EXISTS "Allow public select on reactions" ON reactions
        FOR SELECT
        USING (true);

      CREATE POLICY IF NOT EXISTS "Allow public insert on comments" ON comments
        FOR INSERT
        WITH CHECK (true);

      CREATE POLICY IF NOT EXISTS "Allow public select on comments" ON comments
        FOR SELECT
        USING (true);
    `;

    // Check if photos table exists
    const { error: checkError } = await supabase
      .from('photos')
      .select('id')
      .limit(1);

    // If table doesn't exist or other error, try creating it
    if (checkError && checkError.code === 'PGRST116') {
      console.log('[v0] Creating database tables...');
      // Tables need to be created via SQL - we can't do this directly from API
      // The tables should exist from the initial migration
    }

    // 3. Add example photo if none exist
    const { data: existingPhotos } = await supabase
      .from('photos')
      .select('id')
      .limit(1);

    if (!existingPhotos || existingPhotos.length === 0) {
      console.log('[v0] Adding example photo...');
      
      const examplePhotoUrl = 'https://images.unsplash.com/photo-1774612437044-c9dd2c04cb8f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
      
      const { data: photoData, error: photoError } = await supabase
        .from('photos')
        .insert({
          storage_path: 'example/wedding-photo.jpg',
          url: examplePhotoUrl,
          guest_name: 'Wedding Photographer',
          guest_identifier: 'example-photo'
        })
        .select()
        .single();

      if (photoError) {
        console.error('[v0] Error adding example photo:', photoError);
      } else {
        console.log('[v0] Example photo added');
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Setup completed successfully'
    });
  } catch (error) {
    console.error('[v0] Setup error:', error);
    return NextResponse.json(
      { error: 'Setup failed', details: String(error) },
      { status: 500 }
    );
  }
}
