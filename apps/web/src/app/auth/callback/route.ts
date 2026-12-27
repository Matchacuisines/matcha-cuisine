import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.json(
      { stage: "callback_reached", error: "missing_code" },
      { status: 400 },
    );
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      const message = error.message.toLowerCase();

      const reason = message.includes("code verifier")
        ? "code_verifier"
        : message.includes("expired")
          ? "expired_code"
          : "exchange_failed";

      return NextResponse.json(
        {
          stage: "callback_reached",
          error: reason,
          origin: request.nextUrl.origin,
        },
        { status: 400 },
      );
    }

    return NextResponse.redirect(
      new URL("/account", request.url),
    );
  } catch {
    return NextResponse.json(
      {
        stage: "callback_reached",
        error: "callback_exception",
        origin: request.nextUrl.origin,
      },
      { status: 500 },
    );
  }
}