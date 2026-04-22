import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('[v0] Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seedExamplePhoto() {
  try {
    console.log('[v0] Starting to seed example photo...');

    // Check if photos table exists and is empty
    const { data: existingPhotos, error: fetchError } = await supabase
      .from('photos')
      .select('id')
      .limit(1);

    if (fetchError && fetchError.code !== 'PGRST116') {
      console.error('[v0] Error checking existing photos:', fetchError);
      return;
    }

    // If photos already exist, skip
    if (existingPhotos && existingPhotos.length > 0) {
      console.log('[v0] Photos already exist, skipping seed');
      return;
    }

    // Insert example photo
    const examplePhotoUrl = 'https://images.unsplash.com/photo-1774612437044-c9dd2c04cb8f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    
    const { data: photoData, error: insertError } = await supabase
      .from('photos')
      .insert({
        storage_path: 'example/wedding-photo-example.jpg',
        url: examplePhotoUrl,
        guest_name: 'Example',
        guest_identifier: 'example-photo'
      })
      .select()
      .single();

    if (insertError) {
      console.error('[v0] Error inserting example photo:', insertError);
      return;
    }

    console.log('[v0] Example photo seeded successfully:', photoData.id);
  } catch (error) {
    console.error('[v0] Seed error:', error);
  }
}

seedExamplePhoto();
