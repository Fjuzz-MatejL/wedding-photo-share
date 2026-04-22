import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Photo = {
  id: string;
  created_at: string;
  storage_path: string;
  url: string;
  guest_name: string | null;
  guest_identifier: string | null;
  upload_count: number;
  reactions_count?: number;
  comments_count?: number;
  media_type?: 'image' | 'video';
};

// Helper to detect media type from URL
export function getMediaType(url: string): 'image' | 'video' {
  const videoExtensions = ['.mp4', '.mov', '.webm', '.avi'];
  const ext = url.toLowerCase().split('?')[0];
  return videoExtensions.some(e => ext.endsWith(e)) ? 'video' : 'image';
}

export type Reaction = {
  id: string;
  photo_id: string;
  guest_identifier: string;
  created_at: string;
};

export type Comment = {
  id: string;
  photo_id: string;
  guest_name: string | null;
  guest_identifier: string;
  text: string;
  created_at: string;
};
