
import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";
import { authenticateDiscordBotRequest } from "@/lib/integrations/discord-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type MemberPayload = {
  id: string;
  username: string;
  global_name?: string | null;
  avatar?: string | null;
  roles: string[];
  joined_at?: string | null;
};

type RequestPayload =
  | { event: "upsert"; guild_id: string; member: MemberPayload }
  | { event: "remove"; guild_id: string; member: { id: string } };

const validDiscordId = (value: unknown): value is string =>
  typeof value === "string" && /^\d{17,20}$/.test(value);

export async function POST(request: Request) {
  const rawBody = await request.text();

  if (rawBody.length > 16_384) {
    return NextResponse.json(
      { error: "Request body is too large." },
      { status: 413 },
    );
  }

  let admin;
  try {
    admin = createAdminClient();
  } catch {
    return NextResponse.json(
      { error: "Integration service is unavailable." },
      { status: 503 },
    );
  }

  const authError = await authenticateDiscordBotRequest(
    request,
    rawBody,
    admin,
  );

  if (authError) return authError;

  let payload: RequestPayload;

  try {
    payload = JSON.parse(rawBody) as RequestPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const configuredGuildId = process.env.DISCORD_GUILD_ID;

  if (
    !configuredGuildId ||
    payload.guild_id !== configuredGuildId ||
    !validDiscordId(payload.guild_id)
  ) {
    return NextResponse.json(
      { error: "Guild is not configured for this integration." },
      { status: 403 },
    );
  }

  if (
    !payload ||
    typeof payload !== "object" ||
    !["upsert", "remove"].includes(payload.event) ||
    !payload.member ||
    !validDiscordId(payload.member.id)
  ) {
    return NextResponse.json(
      { error: "Invalid member event." },
      { status: 400 },
    );
  }

  const userId = payload.member.id;
  const now = new Date().toISOString();

  try {
    if (payload.event === "upsert") {
      const member = payload.member as MemberPayload;

      if (
        typeof member.username !== "string" ||
        member.username.length < 1 ||
        member.username.length > 100 ||
        !Array.isArray(member.roles) ||
        member.roles.length > 250 ||
        !member.roles.every(validDiscordId) ||
        (member.joined_at != null &&
          (typeof member.joined_at !== "string" ||
            !Number.isFinite(Date.parse(member.joined_at))))
      ) {
        return NextResponse.json(
          { error: "Invalid member fields." },
          { status: 400 },
        );
      }

      const { error } = await admin
        .from("discord_member_sync")
        .upsert(
          {
            guild_id: payload.guild_id,
            discord_user_id: userId,
            username: member.username,
            global_name: member.global_name ?? null,
            avatar_hash: member.avatar ?? null,
            role_ids: member.roles,
            joined_at: member.joined_at ?? null,
            is_in_guild: true,
            synced_at: now,
          },
          { onConflict: "guild_id,discord_user_id" },
        );

      if (error) throw error;
    } else {
      const { error } = await admin
        .from("discord_member_sync")
        .update({ is_in_guild: false, synced_at: now })
        .eq("guild_id", payload.guild_id)
        .eq("discord_user_id", userId);

      if (error) throw error;
    }

    // Record the successful member event.
    const { error: auditError } = await admin
      .from("audit_logs")
      .insert({
        actor_discord_id: userId,
        action: `discord.member.${payload.event}`,
        target_type: "discord_member",
        target_id: userId,
        source: "discord_bot",
        details: {
          guild_id: payload.guild_id,
          event: payload.event,
        },
      });

    if (auditError) throw auditError;

    // Keep the integration's last successful activity current.
    const { error: integrationError } = await admin
      .from("bot_integrations")
      .upsert(
        {
          provider: "discord",
          name: "Matcha Cuisine Discord Bot",
          guild_id: payload.guild_id,
          status: "active",
          last_successful_sync_at: now,
          updated_at: now,
        },
        { onConflict: "provider,guild_id" },
      );

    if (integrationError) throw integrationError;

    return NextResponse.json({ success: true });
  } catch {
    // Do not return internal database errors or credentials to the caller.
    return NextResponse.json(
      { error: "Member sync failed." },
      { status: 500 },
    );
  }
}
