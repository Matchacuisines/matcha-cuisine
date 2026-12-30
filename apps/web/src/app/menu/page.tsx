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

export default async function MenuPage() {
  const supabase = await createClient();

  const [
    { data: categories, error: categoryError },
    { data: items, error: itemError },
  ] = await Promise.all([
  supabase
  .from("site_settings")
  .select("setting_value")
  .eq("setting_key", "active_season")
  .single(),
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
      .order("sort_order")
      .order("name"),
  ]);

  if (categoryError || itemError) {
    console.error("Menu loading error:", categoryError || itemError);

    return (
      <main className="menu-page">
        <section className="menu-error">
          <span className="menu-kicker">MATCHA CUISINE</span>
          <h1>Our kitchen is taking a little break.</h1>
          <p>Please come back soon to explore our menu.</p>
          <Link href="/" className="menu-button">
            Back home
          </Link>
        </section>
      </main>
    );
  }

  return (
    <MenuCatalogue
      categories={(categories ?? []) as MenuCategory[]}
      items={(items ?? []) as MenuItem[]}
    />
  );
}