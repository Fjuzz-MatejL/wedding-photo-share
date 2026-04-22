import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const r2AccountId = process.env.CLOUDFLARE_R2_ACCOUNT_ID!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Generate the correct R2 public URL format
function getPublicUrl(storagePath: string): string {
  return `https://pub-f4a2a3d3561c40a5b6b70f1e3ebb2a64.r2.dev/${storagePath}`;
}

export async function POST(request: NextRequest) {
  try {
    const { key, fileName, guestName, guestIdentifier } = await request.json();

    if (!key || !fileName) {
      return NextResponse.json(
        { error: "Missing key or fileName" },
        { status: 400 },
      );
    }

    // The key already includes the uploads/ prefix from pushduck config
    const publicUrl = getPublicUrl(key);

    const { data, error } = await supabase
      .from("photos")
      .insert({
        storage_path: key,
        url: publicUrl,
        guest_name: guestName || null,
        guest_identifier: guestIdentifier || null,
      })
      .select()
      .single();

    if (error) {
      console.error("[pushduck] Database error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, photo: data });
  } catch (error) {
    console.error("[pushduck] Register API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
