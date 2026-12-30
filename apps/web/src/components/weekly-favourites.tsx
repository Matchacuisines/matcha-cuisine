
import { createClient } from "../lib/supabase/server";
import FoodCard from "./food-card";

type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  category_id: string | null;
  sort_order: number;
};

type OrderItem = {
  menu_item_id: string | null;
  item_name: string;
  quantity: number;
  orders:
    | { status: string; created_at: string }
    | { status: string; created_at: string }[];
};

export default async function WeeklyFavourites() {
  const supabase = await createClient();

  const [itemsResult, categoriesResult, ordersResult] =
    await Promise.all([
      supabase
        .from("menu_items")
        .select(
          "id, name, description, image_url, category_id, sort_order"
        )
        .eq("is_active", true)
        .eq("is_available", true)
        .order("sort_order")
        .order("name"),

      supabase
        .from("menu_categories")
        .select("id, name")
        .eq("is_active", true),

      supabase
        .from("order_items")
        .select(
          "menu_item_id, item_name, quantity, orders!inner(status, created_at)"
        ),
    ]);

  if (itemsResult.error) {
    console.error(
      "Weekly favourites menu query failed:",
      itemsResult.error
    );
    return null;
  }

  if (categoriesResult.error) {
    console.error(
      "Weekly favourites categories query failed:",
      categoriesResult.error
    );
  }

  if (ordersResult.error) {
    console.error(
      "Weekly favourites orders query failed:",
      ordersResult.error
    );
  }

  const items = (itemsResult.data ?? []) as MenuItem[];

  const categories = new Map(
    (categoriesResult.data ?? []).map((category) => [
      category.id,
      category.name,
    ])
  );

  const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const totals = new Map<string, number>();

  if (!ordersResult.error) {
    for (const row of (ordersResult.data ?? []) as unknown as OrderItem[]) {
      const order = Array.isArray(row.orders)
        ? row.orders[0]
        : row.orders;

      if (!order) continue;

      const status = order.status.toLowerCase();

      if (
        ["cancelled", "canceled", "rejected", "failed"].includes(status) ||
        new Date(order.created_at).getTime() < cutoff
      ) {
        continue;
      }

      const item = items.find(
        (menuItem) =>
          menuItem.id === row.menu_item_id ||
          menuItem.name.toLowerCase() === row.item_name.toLowerCase()
      );

      if (!item) continue;

      totals.set(
        item.id,
        (totals.get(item.id) ?? 0) +
          Math.max(0, Number(row.quantity) || 0)
      );
    }
  }

  const rankedItems = [...items]
    .filter((item) => totals.has(item.id))
    .sort(
      (a, b) =>
        (totals.get(b.id) ?? 0) - (totals.get(a.id) ?? 0) ||
        a.name.localeCompare(b.name)
    )
    .slice(0, 4);

  const hasOrderHistory = rankedItems.length > 0;
  const featuredItems = hasOrderHistory
    ? rankedItems
    : items.slice(0, 4);

  return (
    <section className="featured-section">
      <div className="featured-heading">
        <div>
          <span className="section-kicker">
            <span aria-hidden="true">❧</span>{" "}
            {hasOrderHistory
              ? "THE COMMUNITY'S FAVOURITES"
              : "A LITTLE TASTE OF MATCHA"}
          </span>

          <h2>
            This week's <em>favourites.</em>
          </h2>

          <p>
            {hasOrderHistory
              ? "The foods ordered most over the last seven days."
              : "Explore a few lovely picks from our menu."}
          </p>
        </div>

        <a className="featured-week-label" href="/menu">
          <span className="featured-status-dot" />
          View the menu
        </a>
      </div>

      {featuredItems.length > 0 ? (
        <div
          className="featured-scroll"
          role="region"
          aria-label="Weekly favourite foods"
          tabIndex={0}
        >
          {featuredItems.map((item, index) => (
            <FoodCard
              key={item.id}
              name={item.name}
              category={
                categories.get(item.category_id ?? "") ?? "MATCHA MENU"
              }
              description={
                item.description ?? "Discover this treat on our menu."
              }
              image={item.image_url ?? undefined}
              rank={String(index + 1).padStart(2, "0")}
              href="/menu"
            />
          ))}
        </div>
      ) : (
        <p>No available menu items to feature just yet.</p>
      )}

      <div className="featured-scroll-note">
        <span>EXPLORE THE MENU</span>
        <span aria-hidden="true">⟶</span>
      </div>
    </section>
  );
}
