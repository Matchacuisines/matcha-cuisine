
import Link from "next/link";
import { createClient } from "../../lib/supabase/server";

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

function formatPrice(price: number) {
  return `${Number(price).toLocaleString("en-US")} BBC`;
}

export default async function MenuPage() {
  const supabase = await createClient();

  const [
    { data: categories, error: categoryError },
    { data: items, error: itemError },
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
      .order("sort_order")
      .order("name"),
  ]);

  if (categoryError || itemError) {
    console.error("Menu loading error:", categoryError || itemError);

    return (
      <main className="menu-page">
        <section className="menu-heading">
          <span className="section-kicker">MATCHA CUISINE</span>
          <h1>Our menu</h1>
          <p>
            Our menu is having a little moment. Please try again
            soon.
          </p>
          <Link href="/" className="button-primary">
            Back home
          </Link>
        </section>
      </main>
    );
  }

  const allCategories = (categories ?? []) as MenuCategory[];
  const allItems = (items ?? []) as MenuItem[];

  const childrenOf = (parentId: string) =>
    allCategories
      .filter((category) => category.parent_id === parentId)
      .sort((a, b) => a.sort_order - b.sort_order);

  const itemsIn = (categoryId: string) =>
    allItems.filter((item) => item.category_id === categoryId);

  const roots = allCategories
    .filter((category) => category.parent_id === null)
    .sort((a, b) => a.sort_order - b.sort_order);

  const renderItems = (category: MenuCategory) => {
    const foods = itemsIn(category.id);

    if (!foods.length) {
      return (
        <p className="menu-empty">
          New treats are being prepared for this section.
        </p>
      );
    }

    return (
      <div className="menu-food-grid">
        {foods.map((food) => (
          <article className="menu-food-card" key={food.id}>
            {food.image_url ? (
              <img
                className="menu-food-image"
                src={food.image_url}
                alt={food.name}
                loading="lazy"
              />
            ) : (
              <div className="menu-food-placeholder" aria-hidden="true">
                <span>🍵</span>
              </div>
            )}

            <div className="menu-food-info">
              <span className="menu-food-label">
                {food.is_seasonal ? "SEASONAL FAVOURITE" : "MADE WITH CARE"}
              </span>

              <h3>{food.name}</h3>

              {food.description && <p>{food.description}</p>}

              <div className="menu-food-prices">
                <div>
                  <span>In season</span>
                  <strong>{formatPrice(food.in_season_price)}</strong>
                </div>
                {food.is_seasonal && (
                  <div>
                    <span>Off season</span>
                    <strong>{formatPrice(food.off_season_price)}</strong>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    );
  };

  const renderCategory = (category: MenuCategory) => {
    const children = childrenOf(category.id);

    return (
      <section className="menu-category-section" key={category.id}>
        <div className="menu-category-heading">
          <span className="section-kicker">A LITTLE SOMETHING LOVELY</span>
          <h2>{category.name}</h2>
        </div>

        {children.length ? (
          children.map((child) => (
            <section className="menu-subcategory" key={child.id}>
              <h3>{child.name}</h3>

              {childrenOf(child.id).length ? (
                childrenOf(child.id).map((leaf) => (
                  <div className="menu-leaf-section" key={leaf.id}>
                    <h4>{leaf.name}</h4>
                    {renderItems(leaf)}
                  </div>
                ))
              ) : (
                renderItems(child)
              )}
            </section>
          ))
        ) : (
          renderItems(category)
        )}
      </section>
    );
  };

  return (
    <main className="menu-page">
      <section className="menu-hero">
        <span className="section-kicker">A LITTLE TASTE OF HAPPINESS</span>
        <h1>
          Find your
          <br />
          <em>matcha moment.</em>
        </h1>
        <p>
          From cosy classics to seasonal treats, discover
          something lovely for your next Matcha Cuisine order.
        </p>
        <a href="#menu-sections" className="button-primary">
          Explore the menu ↓
        </a>
        <span className="menu-hero-flower" aria-hidden="true">
          ✿
        </span>
      </section>

      <nav className="menu-jump-links" aria-label="Menu sections">
        {roots.map((root) => (
          <a key={root.id} href={`#${root.slug}`}>
            {root.name}
          </a>
        ))}
      </nav>

      <div id="menu-sections" className="menu-content">
        {roots.map((root) => (
          <div id={root.slug} key={root.id}>
            {renderCategory(root)}
          </div>
        ))}

        {!allItems.length && (
          <p className="menu-empty">
            Our menu is growing. Please check back soon!
          </p>
        )}
      </div>

      <section className="menu-closing">
        <span aria-hidden="true">✿</span>
        <h2>A little kindness in every order.</h2>
        <p>Thank you for choosing Matcha Cuisine.</p>
        <Link href="/" className="button-secondary">
          Back to home
        </Link>
      </section>
    </main>
  );
}
