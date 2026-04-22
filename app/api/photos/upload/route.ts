import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Initialize storage bucket if needed
async function ensurePhotoBucket() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    
    const photoBucketExists = buckets?.some(b => b.name === 'photos');

    if (!photoBucketExists) {
      await supabase.storage.createBucket('photos', {
        public: true,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/jpg']
      });
      console.log('[v0] Created photos bucket');
    }
  } catch (error) {
    console.error('[v0] Bucket initialization error:', error);
  }
}

export async function POST(request: NextRequest) {
  try {
    // Ensure bucket exists
    await ensurePhotoBucket();

    const formData = await request.formData();
    const files = formData.getAll('files') as File[];
    const guestName = formData.get('guestName') as string;
    const guestIdentifier = formData.get('guestIdentifier') as string;

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: 'No files provided' },
        { status: 400 }
      );
    }

    const uploadedPhotos = [];

    for (const file of files) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        continue;
      }

      // Create unique filename
      const timestamp = Date.now();
      const random = Math.random().toString(36).substring(7);
      const filename = `${timestamp}-${random}-${file.name}`;
      const filepath = `uploads/${filename}`;

      // Convert File to Buffer for upload
      const buffer = await file.arrayBuffer();

      // Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('photos')
        .upload(filepath, buffer, {
          contentType: file.type,
          upsert: false
        });

      if (uploadError) {
        console.error('[v0] Upload error:', uploadError);
        continue;
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('photos')
        .getPublicUrl(filepath);

      // Insert photo record
      const { data: photoData, error: dbError } = await supabase
        .from('photos')
        .insert({
          storage_path: filepath,
          url: publicUrl,
          guest_name: guestName || null,
          guest_identifier: guestIdentifier || null
        })
        .select()
        .single();

      if (dbError) {
        console.error('[v0] Database error:', dbError);
        continue;
      }

      uploadedPhotos.push(photoData);
    }

    if (uploadedPhotos.length === 0) {
      return NextResponse.json(
        { error: 'No files were successfully uploaded' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      photos: uploadedPhotos,
      count: uploadedPhotos.length
    });
  } catch (error) {
    console.error('[v0] Upload API error:', error);
    return NextResponse.json(
      { error: 'Upload failed' },
      { status: 500 }
    );
  }
}
