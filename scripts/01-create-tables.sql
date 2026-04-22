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

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_reactions_photo_id ON reactions(photo_id);
CREATE INDEX IF NOT EXISTS idx_comments_photo_id ON comments(photo_id);
CREATE INDEX IF NOT EXISTS idx_photos_created_at ON photos(created_at DESC);

-- Enable RLS (Row Level Security)
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public access (no authentication required)
CREATE POLICY "Allow public insert on photos" ON photos
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public select on photos" ON photos
  FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert on reactions" ON reactions
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public select on reactions" ON reactions
  FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert on comments" ON comments
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public select on comments" ON comments
  FOR SELECT
  USING (true);
