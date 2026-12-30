
import Link from "next/link";
import "./menu.css";
import { createClient } from "../../lib/supabase/server";
import MenuCatalogue from "../../components/menu-catalogue";

type MenuCategory = {
  id: string;
  name: string;
  slug: string;
  parent_id: string | null;
  sort_order: number;
};

type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  in_season_price: number;
  off_season_price: number;
  is_seasonal: boolean;
  category_id: string | null;
};

type ActiveSeason = "in_season" | "off_season";

export default async function MenuPage() {
  const supabase = await createClient();

  const [
    { data: categories, error: categoryError },
    { data: items, error: itemError },
    { data: seasonSetting, error: seasonError },
  ] = await Promise.all([
    supabase
      .from("menu_categories")
      .select("id, name, slug, parent_id, sort_order")
      .eq("is_active", true)
      .order("sort_order"),

    supabase
      .from("menu_items")
      .select(
        "id, name, description, image_url, in_season_price, off_season_price, is_seasonal, category_id"
      )
      .eq("is_active", true)
      .eq("is_available", true)
      .order("sort_order")
      .order("name"),

    supabase
      .from("site_settings")
      .select("setting_value")
      .eq("setting_key", "active_season")
      .maybeSingle(),
  ]);

  if (categoryError) {
    console.error("Menu categories query failed:", categoryError);
  }

  if (seasonError) {
    console.error("Active season query failed:", seasonError);
  }

  if (itemError) {
    console.error("Menu items query failed:", itemError);

    return (
      <main className="menu-page">
        <section className="menu-error">
          <span className="menu-kicker">MATCHA CUISINE</span>
          <h1>Our menu is temporarily unavailable.</h1>
          <p>
            Please try again shortly. We're working on getting the menu
            back for you.
          </p>
          <Link href="/" className="menu-button">
            Back home
          </Link>
        </section>
      </main>
    );
  }

  const activeSeason: ActiveSeason =
    !seasonError && seasonSetting?.setting_value === "off_season"
      ? "off_season"
      : "in_season";

  return (
    <MenuCatalogue
      categories={
        categoryError ? [] : ((categories ?? []) as MenuCategory[])
      }
      items={(items ?? []) as MenuItem[]}
      activeSeason={activeSeason}
    />
  );
}
