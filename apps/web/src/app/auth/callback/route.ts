
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

function accountError(request: NextRequest, reason: string) {
  const url = new URL("/account", request.url);
  url.searchParams.set("authError", reason);
  return NextResponse.redirect(url);
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (!code) {
    return accountError(request, "missing_code");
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

      return accountError(request, reason);
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return accountError(request, "user_not_found");
    }

    const { error: profileError } = await supabase
      .from("profiles")
      .upsert(
        {
          id: user.id,
          discord_user_id:
            user.user_metadata?.provider_id ?? null,
        },
        { onConflict: "id", ignoreDuplicates: true },
      );

    if (profileError) {
      console.error(
        "Profile creation failed:",
        profileError.message,
      );
      return accountError(request, "profile_creation_failed");
    }

    return NextResponse.redirect(new URL("/account", request.url));
  } catch (error) {
    console.error("Authentication callback failed:", error);
    return accountError(request, "callback_exception");
  }
}
