import { createClient } from "@supabase/supabase-js";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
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
    const formData = await request.formData();
    const files = formData.getAll("files") as File[];
    const guestName = formData.get("guestName") as string;
    const guestIdentifier = formData.get("guestIdentifier") as string;

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    const uploadedPhotos = [];

    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        continue;
      }

      const timestamp = Date.now();
      const random = Math.random().toString(36).substring(7);
      const filename = `${timestamp}-${random}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
      const key = `uploads/${filename}`;

      const buffer = await file.arrayBuffer();

      await r2Client.send(
        new PutObjectCommand({
          Bucket: BUCKET_NAME,
          Key: key,
          Body: Buffer.from(buffer),
          ContentType: file.type,
        }),
      );

      const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL_BASE}/${key}`;

      const { data: photoData, error: dbError } = await supabase
        .from("photos")
        .insert({
          storage_path: key,
          url: publicUrl,
          guest_name: guestName || null,
          guest_identifier: guestIdentifier || null,
        })
        .select()
        .single();

      if (dbError) {
        console.error("[v0] Database error:", dbError);
        continue;
      }

      uploadedPhotos.push(photoData);
    }

    if (uploadedPhotos.length === 0) {
      return NextResponse.json(
        { error: "No files were successfully uploaded" },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      photos: uploadedPhotos,
      count: uploadedPhotos.length,
    });
  } catch (error) {
    console.error("[v0] Upload API error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
