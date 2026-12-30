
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

    const { error: exchangeError } =
      await supabase.auth.exchangeCodeForSession(code);

    if (exchangeError) {
      const message = exchangeError.message.toLowerCase();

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

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json(
        { stage: "callback_reached", error: "user_not_found" },
        { status: 401 },
      );
    }

    // Create a profile only if this customer doesn't already have one.
    // Existing profile details will not be overwritten.
    const { error: profileError } = await supabase
      .from("profiles")
      .upsert(
        { id: user.id },
        {
          onConflict: "id",
          ignoreDuplicates: true,
        },
      );

    if (profileError) {
      console.error("Failed to create customer profile:", profileError);

      return NextResponse.json(
        {
          stage: "callback_reached",
          error: "profile_creation_failed",
        },
        { status: 500 },
      );
    }

    return NextResponse.redirect(new URL("/account", request.url));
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
