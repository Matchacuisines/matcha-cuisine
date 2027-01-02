import "server-only";

import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  hasPermission,
  type Permission,
  type VerifiedStaffAccess,
} from "@/lib/staff/permissions";

interface StaffDatabaseRecord {
  auth_user_id: string | null;
  discord_user_id: string | null;
  status: "pending" | "active" | "suspended" | "revoked";
  identity_verified: boolean;
}

export interface AuthorizedStaff {
  user: User;
  staff: VerifiedStaffAccess;
  permissions: Set<Permission>;
}

type AuthorizationResult =
  | { ok: true; access: AuthorizedStaff }
  | {
      ok: false;
      response: NextResponse;
    };

function denied(
  status: number,
  message: string,
): AuthorizationResult {
  return {
    ok: false,
    response: NextResponse.json(
      { error: message },
      { status },
    ),
  };
}

/**
 * Get the Discord ID from the Discord OAuth identity recorded
 * by Supabase. Do not accept Discord IDs from request bodies.
 */
function getDiscordIdentityId(user: User): string | null {
  const identities = user.identities ?? [];

  const discordIdentity = identities.find(
    (identity) => identity.provider === "discord",
  );

  if (!discordIdentity) return null;

  const identityData = discordIdentity.identity_data;

  if (!identityData || typeof identityData !== "object") {
    return null;
  }

  const data = identityData as Record<string, unknown>;

  // Discord user IDs are numeric snowflakes.
  const candidates = [data.sub, data.provider_id, data.id];

  for (const candidate of candidates) {
    if (
      typeof candidate === "string" &&
      /^\d{17,20}$/.test(candidate)
    ) {
      return candidate;
    }
  }

  return null;
}

/**
 * Fetch the current member record directly from Discord.
 * No cached role snapshot is used for authorization.
 */
async function fetchCurrentDiscordRoles(
  discordUserId: string,
): Promise<string[] | null> {
  const botToken = process.env.DISCORD_BOT_TOKEN;
  const guildId = process.env.DISCORD_GUILD_ID;

  if (!botToken || !guildId) return null;

  try {
    const response = await fetch(
      `https://discord.com/api/v10/guilds/${guildId}/members/${discordUserId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bot ${botToken}`,
          Accept: "application/json",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );

    // Not found, forbidden, rate-limited, or any other failure:
    // fail closed instead of trusting old role data.
    if (!response.ok) return null;

    const member: unknown = await response.json();

    if (
      !member ||
      typeof member !== "object" ||
      !("user" in member) ||
      !("roles" in member)
    ) {
      return null;
    }

    const data = member as {
      user?: { id?: unknown };
      roles?: unknown;
    };

    if (
      data.user?.id !== discordUserId ||
      !Array.isArray(data.roles) ||
      !data.roles.every(
        (role): role is string => typeof role === "string",
      )
    ) {
      return null;
    }

    return data.roles;
  } catch {
    // Network failure or timeout means no protected access.
    return null;
  }
}

/**
 * Authenticate the user, verify their linked Discord identity,
 * confirm their active staff record, and retrieve current roles.
 */
export async function getVerifiedStaffAccess():
  Promise<AuthorizationResult> {
  let supabase;
  let admin;

  try {
    supabase = await createClient();
    admin = createAdminClient();
  } catch {
    return denied(503, "Staff authorization is unavailable.");
  }

  let user: User | null = null;

  try {
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
      return denied(401, "Please sign in to continue.");
    }

    user = data.user;
  } catch {
    return denied(503, "Authentication is temporarily unavailable.");
  }

  const discordUserId = getDiscordIdentityId(user);

  if (!discordUserId) {
    return denied(
      403,
      "Link and verify your Discord account before accessing staff tools.",
    );
  }

  let record: StaffDatabaseRecord | null = null;

  try {
    const { data, error } = await admin
      .from("staff_members")
      .select(
        "auth_user_id, discord_user_id, status, identity_verified",
      )
      .eq("auth_user_id", user.id)
      .maybeSingle();

    if (error) {
      return denied(503, "Staff authorization is unavailable.");
    }

    record = data as StaffDatabaseRecord | null;
  } catch {
    return denied(503, "Staff authorization is unavailable.");
  }

  if (!record) {
    return denied(
      403,
      "Your staff account has not been registered yet.",
    );
  }

  if (
    record.status !== "active" ||
    !record.identity_verified ||
    record.auth_user_id !== user.id ||
    record.discord_user_id !== discordUserId
  ) {
    return denied(
      403,
      "Your staff account is inactive or needs verification.",
    );
  }

  const discordRoleIds =
    await fetchCurrentDiscordRoles(discordUserId);

  if (discordRoleIds === null) {
    return denied(
      503,
      "Discord verification failed. Please try again later.",
    );
  }

  const staff: VerifiedStaffAccess = {
    discordUserId,
    discordRoleIds,
    identityVerified: true,
    active: true,
    suspended: false,
  };

  const permissions = new Set<Permission>();

  // Build the permission union from verified current Discord roles.
  // Unknown roles grant no permissions.
  const knownPermissions: Permission[] = [
    "dashboard.view",
    "orders.view",
    "orders.view_assigned",
    "orders.view_unassigned",
    "orders.view_chef_details",
    "orders.view_all_details",
    "orders.view_own_history",
    "orders.claim",
    "orders.update_progress",
    "orders.assign",
    "orders.reassign",
    "orders.edit",
    "orders.cancel",
    "members.view",
    "members.manage",
    "members.edit_profile",
    "members.manage_accounts",
    "staff.view",
    "staff.view_chef_profiles",
    "staff.manage",
    "staff.assign_roles",
    "staff.manage_status",
    "staff.suspend",
    "staff.view_audit_log",
    "roles.create",
    "roles.edit",
    "roles.delete",
    "roles.assign",
    "permissions.configure",
    "permissions.override",
    "discord.mappings.configure",
    "staff.link_account",
    "staff.verify_identity",
    "settings.view",
"menu.manage",
"menu.publish",
    "settings.manage",
    "security.manage",
    "audit.retention.configure",
  ];

  for (const permission of knownPermissions) {
    if (hasPermission(staff, permission)) {
      permissions.add(permission);
    }
  }

  return {
    ok: true,
    access: { user, staff, permissions },
  };
}

/**
 * Use this at the start of protected API route handlers.
 *
 * Example:
 * const result = await requireStaffPermission("orders.assign");
 * if (!result.ok) return result.response;
 */
export async function requireStaffPermission(
  permission: Permission,
): Promise<AuthorizationResult> {
  const result = await getVerifiedStaffAccess();

  if (!result.ok) return result;

  if (!result.access.permissions.has(permission)) {
    return denied(403, "You do not have permission to do that.");
  }

  return result;
}
