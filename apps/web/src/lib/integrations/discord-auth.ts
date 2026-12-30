
import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function authenticateDiscordBotRequest(
  request: Request,
  rawBody: string,
  admin: SupabaseClient,
): Promise<NextResponse | null> {
  const secret = process.env.DISCORD_INTEGRATION_SECRET;
  const timestamp = request.headers.get("x-matcha-timestamp");
  const requestId = request.headers.get("x-matcha-request-id");
  const signature = request.headers.get("x-matcha-signature");

  if (!secret || !timestamp || !requestId || !signature) {
    return NextResponse.json(
      { error: "Integration authentication is not configured." },
      { status: 503 },
    );
  }

  if (
    !/^\d{10}$/.test(timestamp) ||
    !/^[a-f0-9]{32,64}$/i.test(requestId) ||
    !/^[a-f0-9]{64}$/i.test(signature)
  ) {
    return NextResponse.json(
      { error: "Invalid integration authentication headers." },
      { status: 401 },
    );
  }

  const requestTime = Number(timestamp);
  const now = Math.floor(Date.now() / 1000);

  if (Math.abs(now - requestTime) > 300) {
    return NextResponse.json(
      { error: "Integration request expired." },
      { status: 401 },
    );
  }

  const expected = createHmac("sha256", secret)
    .update(`${timestamp}.${requestId}.${rawBody}`, "utf8")
    .digest();

  const supplied = Buffer.from(signature, "hex");

  if (
    supplied.length !== expected.length ||
    !timingSafeEqual(supplied, expected)
  ) {
    return NextResponse.json(
      { error: "Invalid integration signature." },
      { status: 401 },
    );
  }

  const { error } = await admin
    .from("integration_request_nonces")
    .insert({
      request_id: requestId,
      expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    });

  if (error?.code === "23505") {
    return NextResponse.json(
      { error: "This integration request has already been used." },
      { status: 409 },
    );
  }

  if (error) {
    return NextResponse.json(
      { error: "Integration request verification failed." },
      { status: 503 },
    );
  }

  return null;
}
