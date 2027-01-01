
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import "./mystery-boxes.css";

type MysteryBox = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price_bbc: number;
  is_seasonal: boolean;
  sort_order: number;
};

type MysteryBoxItem = {
  id: string;
  mystery_box_id: string;
  item_name: string | null;
  quantity: number;
  item_type: string;
};

export default async function MysteryBoxesPage() {
  const supabase = await createClient();

  const { data: boxes, error: boxesError } = await supabase
    .from("mystery_boxes")
    .select(
      "id, name, slug, description, price_bbc, is_seasonal, sort_order",
    )
    .eq("is_active", true)
    .order("sort_order")
    .order("name");

  let items: MysteryBoxItem[] = [];
  let itemsError: string | null = null;

  if (boxesError) {
    console.error("Mystery boxes query failed:", boxesError);
  } else if (boxes?.length) {
    const { data, error } = await supabase
      .from("mystery_box_items")
      .select("id, mystery_box_id, item_name, quantity, item_type")
      .in(
        "mystery_box_id",
        boxes.map((box) => box.id),
      )
      .order("item_name");

    if (error) {
      console.error("Mystery box contents query failed:", error);
      itemsError =
        "We couldn't load the box contents right now. Please try again later.";
    } else {
      items = (data ?? []) as MysteryBoxItem[];
    }
  }

  const groupedItems = new Map<string, MysteryBoxItem[]>();

  for (const item of items) {
    const current = groupedItems.get(item.mystery_box_id) ?? [];
    current.push(item);
    groupedItems.set(item.mystery_box_id, current);
  }

  return (
    <div className="mystery-boxes-page">
      <section className="mystery-boxes-hero">
        <span className="mystery-boxes-eyebrow">
          ✧ THE MATCHA COLLECTION ✧
        </span>
        <h1>A little box of surprises.</h1>
        <p>
          Discover a lovely mix of Bloxburg favourites, sweet treats,
          and savoury bites, all gathered into one box.
        </p>
        <Link href="/menu" className="mystery-boxes-link">
          Explore the menu
        </Link>
      </section>

      <section className="mystery-boxes-content">
        <div className="mystery-boxes-heading">
          <span className="mystery-boxes-eyebrow">MADE FOR SHARING</span>
          <h2>Our Mystery Boxes</h2>
          <p>
            Every box has its own selection of treats and a set price
            in Bloxburg cash (BBC).
          </p>
        </div>

        {boxesError ? (
          <div className="mystery-boxes-message" role="alert">
            Mystery boxes are temporarily unavailable. Please try again
            shortly.
          </div>
        ) : !boxes?.length ? (
          <div className="mystery-boxes-message">
            There are no mystery boxes available right now.
          </div>
        ) : (
          <div className="mystery-boxes-grid">
            {(boxes as MysteryBox[]).map((box) => {
              const contents = groupedItems.get(box.id) ?? [];

              return (
                <article className="mystery-box-card" key={box.id}>
                  <div className="mystery-box-card-top">
                    <span className="mystery-box-icon" aria-hidden="true">
                      ✿
                    </span>
                    <span className="mystery-box-label">
                      {box.is_seasonal ? "Seasonal selection" : "House favourite"}
                    </span>
                  </div>

                  <h3>{box.name}</h3>

                  {box.description && <p>{box.description}</p>}

                  <div className="mystery-box-price">
                    {Number(box.price_bbc).toLocaleString("en-US")} BBC
                  </div>

                  <div className="mystery-box-divider" />

                  <h4>Inside your box</h4>

                  {itemsError ? (
                    <p className="mystery-box-empty">{itemsError}</p>
                  ) : contents.length ? (
                    <ul className="mystery-box-items">
                      {contents.map((item) => (
                        <li key={item.id}>
                          <span>{item.item_name ?? "Unlisted item"}</span>
                          <span className="mystery-box-quantity">
                            ×{item.quantity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mystery-box-empty">
                      Contents are not listed yet.
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
