import { createClient } from "@supabase/supabase-js";
import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const r2Client = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
  },
});

const BUCKET_NAME = process.env.CLOUDFLARE_R2_UPLOAD_BUCKET!;

export async function POST(request: NextRequest) {
  try {
    const { photoId, guestIdentifier, guestName } = await request.json();
    
    // Check for special admin parameter in URL
    const url = new URL(request.url);
    const isAdmin = url.searchParams.get('admin') === 'true';

    if (!photoId || !guestName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Get the photo to verify ownership
    const { data: photo, error: fetchError } = await supabase
      .from("photos")
      .select("*")
      .eq("id", photoId)
      .single();

    if (fetchError || !photo) {
      return NextResponse.json({ error: "Photo not found" }, { status: 404 });
    }

    // Verify ownership - only allow deletion if the guest name matches OR if admin
    if (!isAdmin && photo.guest_name !== guestName) {
      return NextResponse.json(
        { error: "You can only delete your own photos" },
        { status: 403 },
      );
    }

    // Delete from R2 storage
    if (photo.storage_path) {
      try {
        await r2Client.send(
          new DeleteObjectCommand({
            Bucket: BUCKET_NAME,
            Key: photo.storage_path,
          }),
        );
      } catch (r2Error) {
        console.error("[v0] R2 delete error:", r2Error);
      }
    }

    // Delete from database (cascades to reactions and comments)
    const { error: deleteError } = await supabase
      .from("photos")
      .delete()
      .eq("id", photoId);

    if (deleteError) {
      console.error("[v0] Delete error:", deleteError);
      return NextResponse.json(
        { error: "Failed to delete photo" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, photoId });
  } catch (error) {
    console.error("[v0] Delete API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
