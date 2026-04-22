import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function POST(request: NextRequest) {
  try {
    const { photoId, guestIdentifier, action } = await request.json();

    if (!photoId || !guestIdentifier) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (action === 'like') {
      // Check if already liked
      const { data: existing } = await supabase
        .from('reactions')
        .select('id')
        .eq('photo_id', photoId)
        .eq('guest_identifier', guestIdentifier)
        .single();

      if (existing) {
        // Already liked, remove the reaction
        const { error } = await supabase
          .from('reactions')
          .delete()
          .eq('photo_id', photoId)
          .eq('guest_identifier', guestIdentifier);

        if (error) throw error;
        return NextResponse.json({ action: 'removed' });
      } else {
        // Add new reaction
        const { error } = await supabase
          .from('reactions')
          .insert({
            photo_id: photoId,
            guest_identifier: guestIdentifier
          });

        if (error) throw error;
        return NextResponse.json({ action: 'added' });
      }
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('[v0] Reactions API error:', error);
    return NextResponse.json(
      { error: 'Failed to toggle reaction' },
      { status: 500 }
    );
  }
}
