"use client";

import { useEffect, useState } from "react";

type Season = "in_season" | "off_season";

export default function StaffSettingsPage() {
  const [season, setSeason] = useState<Season>("in_season");
  const [selectedSeason, setSelectedSeason] = useState<Season>("in_season");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const staffResponse = await fetch("/api/staff/me", {
          cache: "no-store",
        });

        if (!staffResponse.ok) {
          setMessage("You must be signed in with an authorized staff account.");
          return;
        }

        const staffData = await staffResponse.json();

        if (
          !staffData.staff ||
          !Array.isArray(staffData.permissions) ||
          !staffData.permissions.includes("settings.manage")
        ) {
          setMessage("You don't have permission to manage website settings.");
          return;
        }

        setAuthorized(true);

        const seasonResponse = await fetch("/api/staff/settings/season", {
          cache: "no-store",
        });

        if (!seasonResponse.ok) {
          setMessage("We couldn't load the current season. Please refresh.");
          return;
        }

        const seasonData = await seasonResponse.json();
        const currentSeason: Season =
          seasonData.activeSeason === "off_season"
            ? "off_season"
            : "in_season";

        setSeason(currentSeason);
        setSelectedSeason(currentSeason);
      } catch {
        setMessage("Something went wrong while loading settings.");
      } finally {
        setLoading(false);
      }
    }

    void loadSettings();
  }, []);

  async function saveSeason() {
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/staff/settings/season", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ activeSeason: selectedSeason }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error ?? "We couldn't save the season setting.");
        return;
      }

      setSeason(data.activeSeason);
      setSelectedSeason(data.activeSeason);
      setMessage("Seasonal pricing has been updated successfully.");
    } catch {
      setMessage("Something went wrong while saving. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main>
        <h1>Website settings</h1>
        <p>Loading settings…</p>
      </main>
    );
  }

  if (!authorized) {
    return (
      <main>
        <h1>Website settings</h1>
        <p role="status">{message}</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Website settings</h1>
      <p>Manage the active season used for seasonal menu pricing.</p>

      <section aria-labelledby="season-heading">
        <h2 id="season-heading">Seasonal menu pricing</h2>

        <p>
          Current setting:{" "}
          <strong>
            {season === "in_season" ? "In season" : "Off season"}
          </strong>
        </p>

        <label htmlFor="active-season">Active season</label>
        <select
          id="active-season"
          value={selectedSeason}
          onChange={(event) =>
            setSelectedSeason(event.target.value as Season)
          }
          disabled={saving}
        >
          <option value="in_season">In season — lower seasonal prices</option>
          <option value="off_season">Off season — higher seasonal prices</option>
        </select>

        <p>
          This setting controls which seasonal price the menu displays and
          uses when adding an item to the basket.
        </p>

        <button
          type="button"
          onClick={saveSeason}
          disabled={saving || selectedSeason === season}
        >
          {saving ? "Saving…" : "Save season settings"}
        </button>

        {message && <p role="status" aria-live="polite">{message}</p>}
      </section>
    </main>
  );
}