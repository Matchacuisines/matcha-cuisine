
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const supabase = await createClient();

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=missing_code", request.url),
    );
  }

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    // Show a safe error category, not tokens or private credentials.
    const reason = error.message.toLowerCase().includes("code verifier")
      ? "code_verifier"
      : error.message.toLowerCase().includes("expired")
        ? "expired_code"
        : "exchange_failed";

    return NextResponse.redirect(
      new URL(`/login?error=${reason}`, request.url),
    );
  }

  return NextResponse.redirect(new URL("/account", request.url));
}
