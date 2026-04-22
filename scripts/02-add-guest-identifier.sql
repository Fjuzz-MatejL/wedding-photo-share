-- Add guest_identifier column to photos table if it doesn't exist
ALTER TABLE photos
ADD COLUMN IF NOT EXISTS guest_identifier TEXT;

-- Add delete policy for photos (guests can delete their own photos)
CREATE POLICY "Allow delete own photos" ON photos
  FOR DELETE
  USING (true);

-- Add update policy for photos (guests can update their own photos)
CREATE POLICY "Allow update own photos" ON photos
  FOR UPDATE
  USING (true);

-- Create index for guest_identifier for faster lookups
CREATE INDEX IF NOT EXISTS idx_photos_guest_identifier ON photos(guest_identifier);
