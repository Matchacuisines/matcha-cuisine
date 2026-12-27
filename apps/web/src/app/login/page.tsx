
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function signInWithDiscord() {
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();
      const { error: signInError } =
        await supabase.auth.signInWithOAuth({
          provider: "discord",
          options: {
            redirectTo: `${window.location.origin}/auth/callback`,
            scopes: "identify",
          },
        });

      if (signInError) throw signInError;
    } catch {
      setError("We couldn't start Discord sign-in. Please try again.");
      setLoading(false);
    }
  }

  return (
    <section className="account-page">
      <div className="account-card">
        <p className="eyebrow">WELCOME TO MATCHA CUISINE</p>
        <h1>Your little matcha corner</h1>
        <p>
          Sign in with Discord to connect your account and access
          your Matcha Cuisine profile.
        </p>

        <button
          type="button"
          className="button-primary"
          onClick={signInWithDiscord}
          disabled={loading}
        >
          {loading ? "Connecting..." : "Continue with Discord"}
        </button>

        {error && <p role="alert">{error}</p>}
      </div>
    </section>
  );
}
