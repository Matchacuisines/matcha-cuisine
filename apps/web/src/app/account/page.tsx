"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import "./account.css";

type Profile = {
  preferred_display_name: string;
  roblox_username: string;
  timezone: string;
  available_days: string[];
  availability_start: string;
  availability_end: string;
  availability_notes: string;
  hide_completed_orders: boolean;
};

const emptyProfile: Profile = {
  preferred_display_name: "",
  roblox_username: "",
  timezone: "UTC",
  available_days: [],
  availability_start: "",
  availability_end: "",
  availability_notes: "",
  hide_completed_orders: false,
};

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function AccountPage() {
  const [supabase] = useState(() => createClient());
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    const authError = new URLSearchParams(
      window.location.search,
    ).get("authError");

    const authMessages: Record<string, string> = {
      missing_code: "The sign-in link was incomplete. Please try signing in again.",
      code_verifier: "Your sign-in session expired. Please try again.",
      expired_code: "Your sign-in link expired. Please sign in again.",
      exchange_failed: "We couldn't complete your Discord sign-in. Please try again.",
      user_not_found: "We couldn't verify your account. Please sign in again.",
      profile_creation_failed: "We couldn't set up your account. Please try again later.",
      callback_exception: "Something went wrong during sign-in. Please try again.",
    };

    if (authError) {
      setError(
        authMessages[authError] ??
          "Something went wrong during sign-in. Please try again.",
      );
      window.history.replaceState({}, "", window.location.pathname);
    }

    async function loadAccount() {
      try {
        const { data, error: authError } = await supabase.auth.getUser();

        if (authError) throw authError;
        if (!active) return;

        setUser(data.user);

        if (data.user) {
          const { data: savedProfile, error: profileError } = await supabase
            .from("profiles")
            .select(
              "preferred_display_name, roblox_username, timezone, available_days, availability_start, availability_end, availability_notes, hide_completed_orders",
            )
            .eq("id", data.user.id)
            .maybeSingle();

          if (profileError) throw profileError;
          if (!active) return;

          if (savedProfile) {
            setProfile({
              preferred_display_name:
                savedProfile.preferred_display_name ?? "",
              roblox_username: savedProfile.roblox_username ?? "",
              timezone: savedProfile.timezone ?? "UTC",
              available_days: savedProfile.available_days ?? [],
              availability_start:
                savedProfile.availability_start?.slice(0, 5) ?? "",
              availability_end:
                savedProfile.availability_end?.slice(0, 5) ?? "",
              availability_notes: savedProfile.availability_notes ?? "",
              hide_completed_orders:
                savedProfile.hide_completed_orders ?? false,
            });
          }
        }
    } catch {
        if (active) {
          const currentAuthError = new URLSearchParams(
            window.location.search,
          ).get("authError");

          if (!currentAuthError) {
            setError("We couldn't load your account. Please refresh and try again.");
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadAccount();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setUser(session?.user ?? null);
      if (!session?.user) setProfile(emptyProfile);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  async function signInWithDiscord() {
    setSigningIn(true);
    setError("");

    try {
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
      setSigningIn(false);
    }
  }

  function updateProfile<K extends keyof Profile>(
    key: K,
    value: Profile[K],
  ) {
    setProfile((current) => ({ ...current, [key]: value }));
    setNotice("");
    setError("");
  }

  function toggleDay(day: string) {
    const selected = profile.available_days.includes(day);

    updateProfile(
      "available_days",
      selected
        ? profile.available_days.filter((item) => item !== day)
        : [...profile.available_days, day],
    );
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;

    setSaving(true);
    setError("");
    setNotice("");

    try {
      const { error: saveError } = await supabase.from("profiles").upsert(
        {
          id: user.id,
          preferred_display_name: profile.preferred_display_name.trim(),
          roblox_username: profile.roblox_username.trim(),
          timezone: profile.timezone.trim() || "UTC",
          available_days: profile.available_days,
          availability_start: profile.availability_start || null,
          availability_end: profile.availability_end || null,
          availability_notes: profile.availability_notes.trim(),
          hide_completed_orders: profile.hide_completed_orders,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" },
      );

      if (saveError) throw saveError;
      setNotice("Your profile has been saved successfully. ♡");
      setIsEditing(false);
    } catch {
      setError(
        "We couldn't save your changes. Please try again. If this continues, your profile table permissions may need checking.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    setSigningOut(true);
    setError("");

    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
      setError("We couldn't sign you out. Please try again.");
      setSigningOut(false);
      return;
    }

    setUser(null);
    setProfile(emptyProfile);
    setNotice("");
    setSigningOut(false);
  }

  const discordName =
    user?.user_metadata?.global_name ??
    user?.user_metadata?.full_name ??
    user?.user_metadata?.name ??
    "Matcha member";

  if (loading) {
    return (
      <main className="account-shell">
        <div className="account-loading">
          <span className="account-loading-leaf">✿</span>
          <p>Preparing your little matcha corner…</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="account-shell">
        <div className="account-decoration account-decoration-left">✿</div>
        <div className="account-decoration account-decoration-right">✧</div>

        <section className="account-welcome">
          <div className="account-welcome-art" aria-hidden="true">
            <span className="account-art-sparkle account-art-sparkle-one">✦</span>
            <span className="account-art-sparkle account-art-sparkle-two">✧</span>
            <span className="account-art-cloud" />
            <span className="account-art-icon">❀</span>
            <span className="account-art-caption">a little matcha magic</span>
          </div>

          <p className="account-eyebrow">
            <span>✦</span> WELCOME TO MATCHA CUISINE <span>✦</span>
          </p>

          <h1>
            Your corner
            <br />
            <em>awaits.</em>
          </h1>

          <p className="account-intro">
            Your orders, your details, your little place in our matcha
            community. Sign in to make yourself at home.
          </p>

          <button
            type="button"
            className="account-discord-button"
            onClick={signInWithDiscord}
            disabled={signingIn}
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19.7 5.2a18.2 18.2 0 0 0-4.5-1.4l-.6 1.2a16.8 16.8 0 0 0-5.2 0l-.6-1.2a18.1 18.1 0 0 0-4.5 1.4C1.5 9.4.7 13.5 1.1 17.6a18.2 18.2 0 0 0 5.5 2.8l1.2-2a11.8 11.8 0 0 1-1.9-.9l.5-.4c3.7 1.7 7.7 1.7 11.3 0l.5.4a12 12 0 0 1-1.9.9l1.2 2a18.1 18.1 0 0 0 5.5-2.8c.5-4.8-.8-8.9-3.3-12.4ZM8.7 14.9c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2Zm6.6 0c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2Z" />
            </svg>
            {signingIn ? "Connecting..." : "Continue with Discord"}
            <span aria-hidden="true">↗</span>
          </button>

          {error && (
            <p className="account-message account-message-error" role="alert">
              {error}
            </p>
          )}

          <p className="account-privacy">
            ♡ &nbsp; Quick, simple sign-in with your Discord account
          </p>
          <div className="account-bottom-note">
            <span>────────</span> made with matcha & love <span>────────</span>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="account-shell account-shell-dashboard">
      <div className="account-dashboard">
        <header className="account-dashboard-heading">
          <div>
            <p className="account-eyebrow">
              <span>✦</span> YOUR MATCHA CORNER <span>✦</span>
            </p>
            <h1>
              Welcome home, <em>{profile.preferred_display_name || discordName}</em>
            </h1>
            <p>Keep your details up to date so we can make your experience sweeter.</p>
          </div>
          <button
            type="button"
            className="account-signout-button"
            onClick={signOut}
            disabled={signingOut}
          >
            {signingOut ? "Signing out..." : "Sign out ↗"}
          </button>
        </header>

<div className="account-profile-card">
  <div className="account-card-heading">
    <span className="account-section-icon">❀</span>
    <div>
      <h2>Your little profile</h2>
      <p>Your details, all in one place. ♡</p>
    </div>
  </div>

  <div className="account-discord-detail">
    <span className="account-discord-dot" />
    <div>
      <span className="account-field-label">CONNECTED DISCORD</span>
      <strong>{discordName}</strong>
    </div>
    <span className="account-connected-label">Connected ✓</span>
  </div>

  {!isEditing ? (
    <>
      <div className="account-profile-hero">
{user.user_metadata?.avatar_url || user.user_metadata?.picture ? (
  <img
    className="account-avatar-fallback account-discord-avatar"
    src={user.user_metadata.avatar_url || user.user_metadata.picture}
    alt={`${discordName}'s Discord avatar`}
  />
) : (
  <div className="account-avatar-fallback">🍵</div>
)}
        <p className="account-profile-kicker">✧ YOUR MATCHA PROFILE ✧</p>
        <h2>{profile.preferred_display_name || "Matcha Cutie"}</h2>
        <p className="account-profile-subtitle">
          a little corner just for you ♡
        </p>
        <button
          type="button"
          className="account-edit-button"
          onClick={() => {
            setNotice("");
            setError("");
            setIsEditing(true);
          }}
        >
          ✎ Edit Profile
        </button>
      </div>

      <div className="account-info-grid">
        <div className="account-info-tile">
          <span>🎮</span>
          <small>ROBLOX USERNAME</small>
          <strong>{profile.roblox_username || "Not added yet"}</strong>
        </div>
        <div className="account-info-tile">
          <span>🌎</span>
          <small>TIMEZONE</small>
          <strong>{profile.timezone || "UTC"}</strong>
        </div>
        <div className="account-info-tile">
          <span>🌷</span>
          <small>AVAILABLE DAYS</small>
          <strong>
            {profile.available_days.length
              ? profile.available_days.join(", ")
              : "Not added yet"}
          </strong>
        </div>
        <div className="account-info-tile">
          <span>🕰️</span>
          <small>AVAILABILITY HOURS</small>
          <strong>
            {profile.availability_start && profile.availability_end
              ? `${profile.availability_start} – ${profile.availability_end}`
              : "Not added yet"}
          </strong>
        </div>
        <div className="account-info-tile">
          <span>🧾</span>
          <small>ORDER DISPLAY</small>
          <strong>
            {profile.hide_completed_orders
              ? "Completed orders hidden"
              : "Completed orders visible"}
          </strong>
        </div>
      </div>

      <div className="account-notes-card">
        <span>✿ A LITTLE NOTE</span>
        <p>{profile.availability_notes || "No extra notes added yet. ♡"}</p>
      </div>
    </>
  ) : (
    <form onSubmit={saveProfile}>
      <div className="account-form-grid">
        <label className="account-field">
          <span>Preferred display name</span>
          <input
            value={profile.preferred_display_name}
            onChange={(event) =>
              updateProfile("preferred_display_name", event.target.value)
            }
            maxLength={60}
            placeholder="What should we call you?"
          />
        </label>

        <label className="account-field">
          <span>Roblox username</span>
          <input
            value={profile.roblox_username}
            onChange={(event) =>
              updateProfile("roblox_username", event.target.value)
            }
            maxLength={30}
            placeholder="Your Roblox username"
          />
        </label>

        <label className="account-field">
          <span>Timezone</span>
          <input
            value={profile.timezone}
            onChange={(event) => updateProfile("timezone", event.target.value)}
            placeholder="e.g. America/New_York"
          />
          <small>Use a timezone name such as America/New_York or UTC.</small>
        </label>

        <div className="account-field">
          <span>Available days</span>
          <div className="account-day-grid">
            {days.map((day) => (
              <label
                key={day}
                className={`account-day-chip ${
                  profile.available_days.includes(day) ? "is-selected" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={profile.available_days.includes(day)}
                  onChange={() => toggleDay(day)}
                />
                {day.slice(0, 3)}
              </label>
            ))}
          </div>
        </div>

        <label className="account-field">
          <span>Availability starts</span>
          <input
            type="time"
            value={profile.availability_start}
            onChange={(event) =>
              updateProfile("availability_start", event.target.value)
            }
          />
        </label>

        <label className="account-field">
          <span>Availability ends</span>
          <input
            type="time"
            value={profile.availability_end}
            onChange={(event) =>
              updateProfile("availability_end", event.target.value)
            }
          />
        </label>

        <label className="account-field account-field-full">
          <span>Availability notes</span>
          <textarea
            value={profile.availability_notes}
            onChange={(event) =>
              updateProfile("availability_notes", event.target.value)
            }
            maxLength={1000}
            rows={4}
            placeholder="Anything else we should know about your availability?"
          />
        </label>
      </div>

      <label className="account-preference">
        <input
          type="checkbox"
          checked={profile.hide_completed_orders}
          onChange={(event) =>
            updateProfile("hide_completed_orders", event.target.checked)
          }
        />
        <span>
          <strong>Hide completed orders</strong>
          <small>Keep completed orders out of your default order view.</small>
        </span>
      </label>

      {error && (
        <p className="account-message account-message-error" role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className="account-message account-message-success" role="status">
          {notice}
        </p>
      )}

      <div className="account-form-actions">
        <button
          type="button"
          className="account-cancel-button"
          onClick={() => {
            setIsEditing(false);
            setError("");
            setNotice("");
          }}
          disabled={saving}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="account-discord-button account-save-button"
          disabled={saving}
        >
          {saving ? "Saving your changes..." : "Save changes ♡"}
        </button>
      </div>
    </form>
  )}
</div>

        <p className="account-bottom-note">
          <span>✧</span> a little matcha magic, just for you <span>✧</span>
        </p>
      </div>
    </main>
  );
}