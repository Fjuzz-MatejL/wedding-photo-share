import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function GET() {
  try {
    // Fetch all photos with reaction and comment counts
    const { data: photos, error } = await supabase
      .from('photos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[v0] Fetch photos error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch photos' },
        { status: 500 }
      );
    }

    // Get reactions count for each photo
    const { data: reactions } = await supabase
      .from('reactions')
      .select('photo_id');

    const reactionsMap: { [key: string]: number } = {};
    reactions?.forEach(r => {
      reactionsMap[r.photo_id] = (reactionsMap[r.photo_id] || 0) + 1;
    });

    // Get comments count for each photo
    const { data: comments } = await supabase
      .from('comments')
      .select('photo_id');

    const commentsMap: { [key: string]: number } = {};
    comments?.forEach(c => {
      commentsMap[c.photo_id] = (commentsMap[c.photo_id] || 0) + 1;
    });

    // Enhance photos with counts
    const enhancedPhotos = photos?.map(photo => ({
      ...photo,
      reactions_count: reactionsMap[photo.id] || 0,
      comments_count: commentsMap[photo.id] || 0
    }));

    return NextResponse.json({ photos: enhancedPhotos });
  } catch (error) {
    console.error('[v0] API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
