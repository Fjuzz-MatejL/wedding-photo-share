import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export async function setupStorage() {
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  try {
    // Check if bucket exists
    const { data: buckets } = await supabase.storage.listBuckets();
    
    const photoBucketExists = buckets?.some(b => b.name === 'photos');

    if (!photoBucketExists) {
      // Create the bucket
      const { data, error } = await supabase.storage.createBucket('photos', {
        public: true,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
      });

      if (error) {
        console.error('[v0] Storage bucket creation error:', error);
        return false;
      }

      console.log('[v0] Storage bucket created successfully');
    } else {
      console.log('[v0] Storage bucket already exists');
    }

    return true;
  } catch (error) {
    console.error('[v0] Storage setup error:', error);
    return false;
  }
}
