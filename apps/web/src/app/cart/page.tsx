
"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import "./cart.css";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image_url?: string | null;
  is_seasonal?: boolean;
};

const CART_STORAGE_KEY = "matcha-cuisine-cart";

function readCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is CartItem =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.price === "number" &&
        Number.isFinite(item.price) &&
        item.price >= 0 &&
        typeof item.quantity === "number" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

function formatPrice(price: number) {
  return `${price.toLocaleString("en-US")} BBC`;
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setItems(readCart());
    setLoaded(true);

    const syncCart = () => setItems(readCart());

    window.addEventListener("storage", syncCart);
    window.addEventListener("matcha-cart-updated", syncCart);

    return () => {
      window.removeEventListener("storage", syncCart);
      window.removeEventListener("matcha-cart-updated", syncCart);
    };
  }, []);

  const saveCart = useCallback((nextItems: CartItem[]) => {
    setItems(nextItems);

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      window.dispatchEvent(new Event("matcha-cart-updated"));
    } catch {
      // Keep the current page usable if browser storage is unavailable.
    }
  }, []);

  const updateQuantity = (id: string, change: number) => {
    saveCart(
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    saveCart(items.filter((item) => item.id !== id));
  };

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  if (!loaded) {
    return (
      <main className="cart-page">
        <div className="cart-loading" role="status">
          <span aria-hidden="true">🍵</span>
          <p>Preparing your basket...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-container">
        <div className="cart-breadcrumb">
          <Link href="/menu">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to menu
          </Link>
          <span aria-hidden="true">/</span>
          <span>Your basket</span>
        </div>

        <header className="cart-heading">
          <div>
            <span className="cart-eyebrow">
              <span aria-hidden="true">✧</span> YOUR MATCHA MOMENTS
            </span>
            <h1>Your basket</h1>
            <p>
              A little something lovely, gathered just for you.
            </p>
          </div>

          <div className="cart-count">
            <ShoppingBag size={18} aria-hidden="true" />
            <span>
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </span>
          </div>
        </header>

        {items.length === 0 ? (
          <section className="cart-empty">
            <div className="cart-empty-art" aria-hidden="true">
              <span className="cart-empty-leaf">❧</span>
              <span className="cart-empty-bag">
                <ShoppingBag size={38} strokeWidth={1.3} />
              </span>
              <span className="cart-empty-sparkle">✧</span>
            </div>

            <span className="cart-eyebrow">A FRESH LITTLE START</span>
            <h2>Your basket is waiting for a treat.</h2>
            <p>
              It looks like you haven’t added anything yet. Explore our menu
              and find something delicious for your next Bloxburg moment.
            </p>

            <Link className="cart-primary-button" href="/menu">
              Explore the menu <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <Link className="cart-text-link" href="/">
              Return home
            </Link>
          </section>
        ) : (
          <div className="cart-layout">
            <section className="cart-items-panel" aria-label="Basket items">
              <div className="cart-panel-heading">
                <div>
                  <h2>Your selection</h2>
                  <p>Review your treats before continuing.</p>
                </div>

                <button
                  className="cart-clear-button"
                  type="button"
                  onClick={() => saveCart([])}
                >
                  Clear basket
                </button>
              </div>

              <div className="cart-item-list">
                {items.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <div className="cart-item-image">
                      {item.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.image_url} alt={item.name} />
                      ) : (
                        <span aria-hidden="true">🍵</span>
                      )}
                      {item.is_seasonal && (
                        <span className="cart-seasonal-label">Seasonal</span>
                      )}
                    </div>

                    <div className="cart-item-details">
                      <div className="cart-item-title-row">
                        <h3>{item.name}</h3>
                        <strong>{formatPrice(item.price * item.quantity)}</strong>
                      </div>

                      <p className="cart-unit-price">
                        {formatPrice(item.price)} each
                      </p>

                      <div className="cart-item-bottom">
                        <div
                          className="cart-quantity"
                          aria-label={`Quantity for ${item.name}`}
                        >
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus size={13} aria-hidden="true" />
                          </button>
                          <span aria-live="polite">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus size={13} aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          className="cart-remove-button"
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name} from basket`}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <Link className="cart-continue-link" href="/menu">
                <ArrowLeft size={15} aria-hidden="true" />
                Continue browsing
              </Link>
            </section>

            <aside className="cart-summary">
              <span className="cart-eyebrow">THE LITTLE DETAILS</span>
              <h2>Order summary</h2>

              <div className="cart-summary-line">
                <span>Items ({itemCount})</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div className="cart-summary-line">
                <span>Discounts</span>
                <strong className="cart-summary-muted">Applied at checkout</strong>
              </div>

              <div className="cart-summary-divider" />

              <div className="cart-summary-total">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <p className="cart-summary-note">
                Your final total and any eligible discounts will be confirmed
                during checkout.
              </p>

              <Link className="cart-checkout-button" href="/checkout">
                Continue to checkout
                <ArrowRight size={16} aria-hidden="true" />
              </Link>

              <div className="cart-summary-footnote">
                <Check size={15} aria-hidden="true" />
                <span>Review your selection before placing your order.</span>
              </div>

              <div className="cart-summary-decoration" aria-hidden="true">
                ✧ &nbsp; made with matcha love &nbsp; ✧
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
