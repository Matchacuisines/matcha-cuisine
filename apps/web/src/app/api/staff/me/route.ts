
import { NextResponse } from "next/server";
import { getVerifiedStaffAccess } from "@/lib/staff/authorize";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await getVerifiedStaffAccess();

  if (!result.ok) {
    return result.response;
  }

  return NextResponse.json({
    authenticated: true,
    staff: true,
    roles: result.access.staff.discordRoleIds,
    permissions: [...result.access.permissions],
  });
}
