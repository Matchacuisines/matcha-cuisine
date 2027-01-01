"use client";

import { useEffect, useMemo, useState } from "react";

type ActiveSeason = "in_season" | "off_season";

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

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image_url?: string | null;
  is_seasonal?: boolean;
};

type MenuCatalogueProps = {
  categories: MenuCategory[];
  items: MenuItem[];
  activeSeason: ActiveSeason;
};

const CART_KEY = "matcha-cuisine-cart";

const formatPrice = (price: number) =>
  `${Number(price).toLocaleString("en-US")} BBC`;

export default function MenuCatalogue({
  categories,
  items,
  activeSeason,
}: MenuCatalogueProps) {
  const [search, setSearch] = useState("");
const [selectedSuggestionId, setSelectedSuggestionId] = useState<string | null>(null);
const [showSuggestions, setShowSuggestions] = useState(false);
const [selectedCategory, setSelectedCategory] = useState("all");
const [seasonalOnly, setSeasonalOnly] = useState(false);
const [cartMessage, setCartMessage] = useState("");


const [showBackToTop, setShowBackToTop] = useState(false);

useEffect(() => {
  const updateVisibility = () => {
    setShowBackToTop(window.scrollY > 500);
  };

  updateVisibility();
  window.addEventListener("scroll", updateVisibility, { passive: true });

  return () => {
    window.removeEventListener("scroll", updateVisibility);
  };
}, []);

  function addToCart(item: MenuItem) {
    const price =
      item.is_seasonal && activeSeason === "off_season"
        ? item.off_season_price
        : item.in_season_price;

    try {
      const storedCart = localStorage.getItem(CART_KEY);
      let cart: CartItem[] = [];

      if (storedCart) {
        const parsed: unknown = JSON.parse(storedCart);

        if (Array.isArray(parsed)) {
          cart = parsed.filter(
            (entry): entry is CartItem =>
              entry !== null &&
              typeof entry === "object" &&
              typeof entry.id === "string" &&
              typeof entry.name === "string" &&
              typeof entry.price === "number" &&
              typeof entry.quantity === "number",
          );
        }
      }

      const existingItem = cart.find((entry) => entry.id === item.id);

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.price = price;
        existingItem.name = item.name;
        existingItem.image_url = item.image_url;
        existingItem.is_seasonal = item.is_seasonal;
      } else {
        cart.push({
          id: item.id,
          name: item.name,
          price,
          quantity: 1,
          image_url: item.image_url,
          is_seasonal: item.is_seasonal,
        });
      }

      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      window.dispatchEvent(new Event("matcha-cart-updated"));
      setCartMessage(`${item.name} added to your basket.`);
    } catch {
      setCartMessage(
        "Your basket could not be updated. Please check your browser settings and try again.",
      );
    }
  }

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.sort_order - b.sort_order),
    [categories],
  );

  const categoryMap = useMemo(
    () => new Map(sortedCategories.map((category) => [category.id, category])),
    [sortedCategories],
  );

  const childrenOf = (parentId: string | null) =>
    sortedCategories.filter((category) => category.parent_id === parentId);

  const categoryAndDescendantIds = useMemo(() => {
    const collect = (categoryId: string): string[] => [
      categoryId,
      ...sortedCategories
        .filter((category) => category.parent_id === categoryId)
        .flatMap((category) => collect(category.id)),
    ];

    return selectedCategory === "all"
      ? null
      : new Set(collect(selectedCategory));
  }, [selectedCategory, sortedCategories]);

const searchSuggestions = useMemo(() => {
  const term = search.trim().toLowerCase();

  if (!term || selectedSuggestionId) return [];

  return items
    .filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        (item.description ?? "").toLowerCase().includes(term),
    )
    .slice(0, 6);
}, [items, search, selectedSuggestionId]);

function selectSuggestion(item: MenuItem) {
  setSearch(item.name);
  setSelectedSuggestionId(item.id);
  setShowSuggestions(false);
  setSelectedCategory("all");
  setSeasonalOnly(false);
}

  const filteredItems = useMemo(() => {
    const term = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesSearch = selectedSuggestionId
  ? item.id === selectedSuggestionId
  : !term ||
    item.name.toLowerCase().includes(term) ||
    (item.description ?? "").toLowerCase().includes(term) ||
    (categoryMap.get(item.category_id ?? "")?.name ?? "")
      .toLowerCase()
      .includes(term);

      const matchesCategory =
        !categoryAndDescendantIds ||
        (item.category_id !== null &&
          categoryAndDescendantIds.has(item.category_id));

      const matchesSeason = !seasonalOnly || item.is_seasonal;

      return matchesSearch && matchesCategory && matchesSeason;
    });
}, [
  items,
  search,
  selectedSuggestionId,
  categoryMap,
  categoryAndDescendantIds,
  seasonalOnly,
]);

  const visibleCategories = useMemo(() => {
    const ids = new Set<string>();

    for (const item of filteredItems) {
      if (!item.category_id) continue;

      let current = categoryMap.get(item.category_id);

      while (current) {
        ids.add(current.id);
        current = current.parent_id
          ? categoryMap.get(current.parent_id)
          : undefined;
      }
    }

    return ids;
  }, [filteredItems, categoryMap]);

  const renderItem = (item: MenuItem) => {
    const currentPrice =
      item.is_seasonal && activeSeason === "off_season"
        ? item.off_season_price
        : item.in_season_price;

    return (
      <article className="mc-food-card" key={item.id}>
        <div className="mc-food-image-wrap">
          {item.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="mc-food-image"
              src={item.image_url}
              alt={item.name}
              loading="lazy"
            />
          ) : (
            <div
              className="mc-food-placeholder"
              aria-label="No food image available"
            >
              <span aria-hidden="true">🍵</span>
              <small>Made with matcha love</small>
            </div>
          )}

       {item.is_seasonal && (
  <span className="mc-seasonal-badge">
    ✦ {activeSeason === "in_season" ? "In Season" : "Out of Season"}
  </span>
)}
        </div>

        <div className="mc-food-details">
          <div className="mc-food-heading-row">
            <h3>{item.name}</h3>
            <span className="mc-food-sparkle" aria-hidden="true">
              ✧
            </span>
          </div>

          {item.description && (
            <p className="mc-food-description">{item.description}</p>
          )}

          <div className="mc-food-price-area">
            {item.is_seasonal ? (
              <>
                <div
                  className={`mc-price-line ${
                    activeSeason === "in_season" ? "mc-price-current" : ""
                  }`}
                >
                  <span>
                    In season
                    {activeSeason === "in_season" ? " · Active" : ""}
                  </span>
                  <strong>{formatPrice(item.in_season_price)}</strong>
                </div>

                <div
                  className={`mc-price-line ${
                    activeSeason === "off_season"
                      ? "mc-price-current"
                      : "mc-price-off-season"
                  }`}
                >
                  <span>
                    Off season
                    {activeSeason === "off_season" ? " · Active" : ""}
                  </span>
                  <strong>{formatPrice(item.off_season_price)}</strong>
                </div>
              </>
            ) : (
              <div className="mc-price-line mc-price-current">
                <span>Menu price</span>
                <strong>{formatPrice(item.in_season_price)}</strong>
              </div>
            )}

            <button
              type="button"
              className="mc-reset-button"
              onClick={() => addToCart(item)}
              aria-label={`Add ${item.name} to your basket for ${formatPrice(
                currentPrice,
              )}`}
            >
              Add to basket · {formatPrice(currentPrice)}
            </button>
          </div>
        </div>
      </article>
    );
  };

  const renderCategory = (category: MenuCategory, depth = 0) => {
    if (!visibleCategories.has(category.id)) return null;

    const categoryItems = filteredItems.filter(
      (item) => item.category_id === category.id,
    );
    const children = childrenOf(category.id);

    return (
      <section
        className={`mc-category-section mc-category-depth-${Math.min(depth, 2)}`}
        id={`category-${category.slug}`}
        key={category.id}
      >
        <div className="mc-category-heading">
          <div>
            <span className="mc-section-eyebrow">
              {depth === 0 ? "FROM OUR KITCHEN" : "EXPLORE THE COLLECTION"}
            </span>
            <h2>{category.name}</h2>
          </div>
          <span className="mc-category-count">
            {categoryItems.length}{" "}
            {categoryItems.length === 1 ? "dish" : "dishes"}
          </span>
        </div>

        {categoryItems.length > 0 && (
          <div className="mc-food-grid">{categoryItems.map(renderItem)}</div>
        )}

        {children.map((child) => renderCategory(child, depth + 1))}
      </section>
    );
  };

  const rootCategories = childrenOf(null);
  const categoriesToShow =
    selectedCategory === "all"
      ? rootCategories
      : (() => {
          const selected = categoryMap.get(selectedCategory);
          if (!selected) return rootCategories;

          let root = selected;

          while (root.parent_id) {
            const parent = categoryMap.get(root.parent_id);
            if (!parent) break;
            root = parent;
          }

          return [root];
        })();

  const unassignedItems = filteredItems.filter(
    (item) => !item.category_id || !categoryMap.has(item.category_id),
  );

  return (
    <main className="mc-menu">
      {cartMessage && (
        <p role="status" aria-live="polite">
          {cartMessage}
        </p>
      )}

      <section className="mc-menu-hero">
        <div
          className="mc-hero-ornament mc-hero-ornament-left"
          aria-hidden="true"
        >
          ❧
        </div>
        <div
          className="mc-hero-ornament mc-hero-ornament-right"
          aria-hidden="true"
        >
          ✧
        </div>

        <div className="mc-hero-content">
          <span className="mc-hero-kicker">
            <span aria-hidden="true">✦</span> WELCOME TO MATCHA CUISINE{" "}
            <span aria-hidden="true">✦</span>
          </span>

          <h1>
            A little taste of
            <br />
            <em>something lovely.</em>
          </h1>

          <p>
            Discover your favourites, from cosy kitchen classics to seasonal
            treats made for your next Bloxburg moment.
          </p>

<div className="mc-hero-actions">
  <a className="mc-hero-button" href="#menu-browse">
    Explore Menu <span aria-hidden="true">↓</span>
  </a>

  <a
    className="mc-hero-button mc-hero-button-secondary"
    href="/mystery-boxes"
  >
    Explore Mystery Boxes <span aria-hidden="true">↗</span>
  </a>
</div>

          <div className="mc-hero-note">
            <span aria-hidden="true">❀</span>
            <span>Made with care, served with a little matcha magic.</span>
          </div>
        </div>

        <div className="mc-hero-seal" aria-label="Matcha Cuisine">
          <span className="mc-seal-top">MATCHA</span>
          <span className="mc-seal-icon" aria-hidden="true">
            ♕
          </span>
          <span className="mc-seal-bottom">CUISINE</span>
          <span
            className="mc-seal-star mc-seal-star-left"
            aria-hidden="true"
          >
            ✦
          </span>
          <span
            className="mc-seal-star mc-seal-star-right"
            aria-hidden="true"
          >
            ✦
          </span>
        </div>
      </section>

      <section className="mc-menu-body" id="menu-browse">
        <div className="mc-menu-intro">
          <div>
            <span className="mc-section-eyebrow">THE MATCHA COLLECTION</span>
            <h2>Find your favourite</h2>
            <p>Browse the menu or search for something delicious.</p>
          </div>
          <div className="mc-menu-total">
            <strong>{filteredItems.length}</strong>
            <span>
              {filteredItems.length === 1 ? "menu item" : "menu items"}
            </span>
          </div>
        </div>

        <div className="mc-menu-controls">

<div className="mc-search-autocomplete">
  <label className="mc-search-box">
    <span aria-hidden="true">⌕</span>
    <span className="mc-visually-hidden">Search the menu</span>

    <input
      type="search"
      value={search}
      onFocus={() => setShowSuggestions(true)}
      onChange={(event) => {
        setSearch(event.target.value);
        setSelectedSuggestionId(null);
        setShowSuggestions(true);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setShowSuggestions(false);
        }

        if (event.key === "Enter" && searchSuggestions.length > 0) {
          event.preventDefault();
          selectSuggestion(searchSuggestions[0]);
        }
      }}
      placeholder="Search dishes, treats, or descriptions..."
      autoComplete="off"
      aria-autocomplete="list"
      aria-expanded={showSuggestions && searchSuggestions.length > 0}
    />

    {search && (
      <button
        type="button"
        className="mc-clear-search"
onClick={() => {
  setSearch("");
  setSelectedSuggestionId(null);
  setShowSuggestions(false);
  setSelectedCategory("all");
  setSeasonalOnly(false);
}}
        aria-label="Clear search"
      >
        ×
      </button>
    )}
  </label>

  {showSuggestions && searchSuggestions.length > 0 && (
    <div
      className="mc-search-suggestions"
      role="listbox"
      aria-label="Food suggestions"
    >
      {searchSuggestions.map((item) => (
        <button
          type="button"
          key={item.id}
          className="mc-search-suggestion"
          role="option"
          aria-selected={false}
          onClick={() => selectSuggestion(item)}
        >
          {item.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.image_url} alt="" />
          ) : (
            <span
              className="mc-suggestion-placeholder"
              aria-hidden="true"
            >
              🍵
            </span>
          )}

          <span className="mc-suggestion-copy">
            <strong>{item.name}</strong>
            {item.description && <small>{item.description}</small>}
          </span>

          <span className="mc-suggestion-arrow" aria-hidden="true">
            ↗
          </span>
        </button>
      ))}
    </div>
  )}

  {showSuggestions && search.trim() && searchSuggestions.length === 0 && (
    <div className="mc-search-no-suggestions">
      No matching food items found.
    </div>
  )}
</div>

          <label className="mc-season-toggle">
            <input
              type="checkbox"
              checked={seasonalOnly}
              onChange={(event) => setSeasonalOnly(event.target.checked)}
            />
            <span className="mc-toggle-track" aria-hidden="true">
              <span />
            </span>
            <span>Seasonal treats only</span>
          </label>
        </div>

        <div className="mc-category-nav" aria-label="Filter by menu category">
          <button
            type="button"
            className={`mc-category-chip ${
              selectedCategory === "all" ? "is-active" : ""
            }`}
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
          >
            <span aria-hidden="true">✿</span> All menu
          </button>

          {sortedCategories.map((category) => (
            <button
              type="button"
              className={`mc-category-chip ${
                selectedCategory === category.id ? "is-active" : ""
              }`}
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              aria-pressed={selectedCategory === category.id}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mc-results-line">
          <span>
            {search || seasonalOnly || selectedCategory !== "all"
              ? "YOUR MATCHA SELECTION"
              : "EXPLORE ALL CATEGORIES"}
          </span>
          <span>{filteredItems.length} items to discover</span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="mc-empty-state">
            <span aria-hidden="true">🍵</span>
            <h3>No treats found just yet</h3>
            <p>Try another search or clear your filters to see the full menu.</p>
            <button
              type="button"
              className="mc-reset-button"
              onClick={() => {
  setSearch("");
  setSelectedSuggestionId(null);
  setShowSuggestions(false);
  setSelectedCategory("all");
  setSeasonalOnly(false);
}}
            >
              Show the full menu
            </button>
          </div>
        ) : (
          <div className="mc-menu-results">
            {categoriesToShow.map((category) => renderCategory(category))}

            {unassignedItems.length > 0 && (
              <section className="mc-category-section">
                <div className="mc-category-heading">
                  <div>
                    <span className="mc-section-eyebrow">MORE TO LOVE</span>
                    <h2>More treats</h2>
                  </div>
                </div>
                <div className="mc-food-grid">
                  {unassignedItems.map(renderItem)}
                </div>
              </section>
            )}
          </div>
        )}

        <div className="mc-menu-footnote">
          <span aria-hidden="true">✧</span>
          Prices are listed in Bloxburg cash (BBC). Seasonal item prices vary
          depending on the time of year.
          <span aria-hidden="true">✧</span>
        </div>

      </section>

      {showBackToTop && (
        <button
          type="button"
          className="mc-back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          title="Back to top"
        >
          ↑
        </button>
      )}
    </main>
  );
}