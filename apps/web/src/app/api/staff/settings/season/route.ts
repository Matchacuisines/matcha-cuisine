import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireStaffPermission } from "@/lib/staff/authorize";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const VALID_SEASONS = ["in_season", "off_season"] as const;

export async function GET() {
  let admin;

  try {
    admin = createAdminClient();
    const { data, error } = await admin
      .from("site_settings")
      .select("setting_value")
      .eq("setting_key", "active_season")
      .maybeSingle();

    if (error) throw error;

    return NextResponse.json({
      activeSeason: data?.setting_value ?? "in_season",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not load the active season." },
      { status: 503 },
    );
  }
}

export async function PATCH(request: Request) {
  const result = await requireStaffPermission("settings.manage");

  if (!result.ok) return result.response;

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  if (
    !body ||
    typeof body !== "object" ||
    !("activeSeason" in body) ||
    !VALID_SEASONS.includes(
      (body as { activeSeason: string }).activeSeason as
        (typeof VALID_SEASONS)[number],
    )
  ) {
    return NextResponse.json(
      { error: "Choose a valid season." },
      { status: 400 },
    );
  }

  const activeSeason = (
    body as { activeSeason: (typeof VALID_SEASONS)[number] }
  ).activeSeason;

  try {
    const admin = createAdminClient();

    const { error } = await admin
      .from("site_settings")
      .upsert(
        {
          setting_key: "active_season",
          setting_value: activeSeason,
          updated_at: new Date().toISOString(),
          updated_by: result.access.user.id,
        },
        { onConflict: "setting_key" },
      );

    if (error) throw error;

    return NextResponse.json({ success: true, activeSeason });
  } catch {
    return NextResponse.json(
      { error: "Could not save the active season." },
      { status: 500 },
    );
  }
}