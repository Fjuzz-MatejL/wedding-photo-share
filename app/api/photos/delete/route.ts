import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function POST(request: NextRequest) {
  try {
    const { photoId, guestIdentifier, guestName } = await request.json();

    if (!photoId || !guestIdentifier) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get the photo to verify ownership
    const { data: photo, error: fetchError } = await supabase
      .from('photos')
      .select('*')
      .eq('id', photoId)
      .single();

    if (fetchError || !photo) {
      return NextResponse.json(
        { error: 'Photo not found' },
        { status: 404 }
      );
    }

    // Verify ownership - check if the photo was uploaded by this guest
    // The guest_name acts as the identifier for this guest's uploads
    if (photo.guest_name !== guestName && photo.upload_count !== guestIdentifier) {
      // For sessions without names, we use a simple check - only allow deletion if:
      // 1. The photo has no guest name (anonymous)
      // 2. OR the guest name matches
      if (photo.guest_name && photo.guest_name !== guestName) {
        return NextResponse.json(
          { error: 'You can only delete your own photos' },
          { status: 403 }
        );
      }
    }

    // Delete from storage
    if (photo.storage_path) {
      await supabase.storage
        .from('photos')
        .remove([photo.storage_path]);
    }

    // Delete from database (cascades to reactions and comments)
    const { error: deleteError } = await supabase
      .from('photos')
      .delete()
      .eq('id', photoId);

    if (deleteError) {
      console.error('[v0] Delete error:', deleteError);
      return NextResponse.json(
        { error: 'Failed to delete photo' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, photoId });
  } catch (error) {
    console.error('[v0] Delete API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
