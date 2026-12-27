
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "preferred_display_name, roblox_username, timezone, available_days, availability_start, availability_end, availability_notes, hide_completed_orders, discord_user_id",
    )
    .eq("id", user.id)
    .maybeSingle();

  const discordName =
    user.user_metadata?.global_name ??
    user.user_metadata?.full_name ??
    user.user_metadata?.name ??
    "Discord member";

  return (
    <section className="account-page">
      <div className="account-card">
        <p className="eyebrow">YOUR MATCHA CORNER</p>
        <h1>Welcome, {profile?.preferred_display_name || discordName}!</h1>
        <p>You’re signed in to Matcha Cuisine with Discord.</p>

        <dl>
          <dt>Discord account</dt>
          <dd>{discordName}</dd>

          <dt>Roblox username</dt>
          <dd>{profile?.roblox_username || "Not added yet"}</dd>

          <dt>Profile connection</dt>
          <dd>
            {profile?.discord_user_id
              ? "Discord linked"
              : "Link pending"}
          </dd>
        </dl>

        <Link href="/menu" className="button-primary">
          Explore the menu
        </Link>
      </div>
    </section>
  );
}
