import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const r2AccountId = process.env.CLOUDFLARE_R2_ACCOUNT_ID!;
const r2AccessKeyId = process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!;
const r2SecretAccessKey = process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const photoId = searchParams.get('id');

    if (!photoId) {
      return NextResponse.json({ error: 'Missing photo ID' }, { status: 400 });
    }

    // Fetch photo from database to get storage path
    const { data: photo, error } = await supabase
      .from('photos')
      .select('storage_path, id')
      .eq('id', photoId)
      .single();

    if (error || !photo) {
      return NextResponse.json({ error: 'Photo not found' }, { status: 404 });
    }

    // Fetch the file from R2 using AWS SDK
    const { S3Client, GetObjectCommand } = await import('@aws-sdk/client-s3');
    
    const r2Client = new S3Client({
      region: 'auto',
      credentials: {
        accessKeyId: r2AccessKeyId,
        secretAccessKey: r2SecretAccessKey,
      },
      endpoint: `https://${r2AccountId}.r2.cloudflarestorage.com`,
    });

    const command = new GetObjectCommand({
      Bucket: process.env.CLOUDFLARE_R2_DOWNLOAD_BUCKET!,
      Key: photo.storage_path,
    });

    const r2Response = await r2Client.send(command);

    if (!r2Response.Body) {
      return NextResponse.json({ error: 'Empty file' }, { status: 404 });
    }

    // Convert the stream to a Buffer
    const chunks: Uint8Array[] = [];
    for await (const chunk of r2Response.Body as AsyncIterable<Uint8Array>) {
      chunks.push(chunk);
    }
    const buffer = Buffer.concat(chunks);

    // Determine content type from file extension
    const ext = photo.storage_path.toLowerCase().split('.').pop();
    const contentType = ext === 'mp4' || ext === 'mov' || ext === 'webm' 
      ? 'video/mp4' 
      : ext === 'heic'
      ? 'image/heic'
      : 'image/jpeg';

    // Create headers
    const headers = new Headers();
    headers.set('Content-Type', contentType);
    headers.set('Content-Disposition', `attachment; filename="wedding-photo-${photoId.substring(0, 8)}.${ext || 'jpg'}"`);
    headers.set('Cache-Control', 'private, max-age=3600');

    return new NextResponse(buffer, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error('[download] Error:', error);
    return NextResponse.json(
      { error: 'Failed to download photo' },
      { status: 500 }
    );
  }
}