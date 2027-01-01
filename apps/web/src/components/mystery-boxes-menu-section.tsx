
"use client";

import { useState } from "react";

type MysteryBox = {
  id: string;
  name: string;
  description: string | null;
  price_bbc: number;
  is_seasonal: boolean;
};

type MysteryBoxItem = {
  id: string;
  mystery_box_id: string;
  item_name: string | null;
  quantity: number;
};

type Props = {
  boxes: MysteryBox[];
  items: MysteryBoxItem[];
};

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image_url?: string | null;
  is_seasonal?: boolean;
};

const CART_KEY = "matcha-cuisine-cart";

export default function MysteryBoxesMenuSection({
  boxes,
  items,
}: Props) {
  const [message, setMessage] = useState("");

  function addToCart(box: MysteryBox) {
    try {
      const saved = localStorage.getItem(CART_KEY);
      const cart: CartItem[] = saved ? JSON.parse(saved) : [];

      const cartId = `mystery-box-${box.id}`;
      const existing = cart.find((item) => item.id === cartId);

      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({
          id: cartId,
          name: box.name,
          price: Number(box.price_bbc),
          quantity: 1,
          image_url: null,
          is_seasonal: box.is_seasonal,
        });
      }

      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      window.dispatchEvent(new Event("matcha-cart-updated"));
      setMessage(`${box.name} added to your basket.`);
    } catch {
      setMessage("Couldn't update your basket. Please try again.");
    }
  }

  if (!boxes.length) return null;

  return (
    <section className="mc-mystery-section" id="mystery-boxes">
      <div className="mc-mystery-heading">
        <span className="mc-section-eyebrow">
          ✧ A LITTLE SOMETHING SPECIAL ✧
        </span>
        <h2>Mystery Boxes</h2>
        <p>
          A lovely assortment of Bloxburg favourites, bundled
          together for sharing.
        </p>
      </div>

      {message && (
        <p className="mc-mystery-message" role="status" aria-live="polite">
          {message}
        </p>
      )}

      <div className="mc-mystery-grid">
        {boxes.map((box) => {
          const contents = items.filter(
            (item) => item.mystery_box_id === box.id,
          );

          return (
            <article className="mc-mystery-card" key={box.id}>
              <div className="mc-mystery-card-icon" aria-hidden="true">
                ✿
              </div>

              <span className="mc-mystery-label">
                {box.is_seasonal ? "Seasonal selection" : "House favourite"}
              </span>

              <h3>{box.name}</h3>

              {box.description && <p>{box.description}</p>}

              <div className="mc-mystery-price">
                {Number(box.price_bbc).toLocaleString("en-US")} BBC
              </div>

              <div className="mc-mystery-divider" />

              <h4>Inside your box</h4>

              {contents.length ? (
                <ul className="mc-mystery-items">
                  {contents.map((item) => (
                    <li key={item.id}>
                      <span>{item.item_name ?? "Unlisted item"}</span>
                      <strong>×{item.quantity}</strong>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mc-mystery-empty">
                  Contents are not listed yet.
                </p>
              )}

              <button
                type="button"
                className="mc-reset-button mc-mystery-add"
                onClick={() => addToCart(box)}
              >
                Add to basket
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
