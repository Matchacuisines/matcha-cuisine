
import Link from "next/link";

type FoodCardProps = {
  name: string;
  category: string;
  description: string;
  image?: string;
  emoji?: string;
  rank: string;
  visualClass?: string;
  href?: string;
};

export default function FoodCard({
  name,
  category,
  description,
  image,
  emoji,
  rank,
  visualClass = "",
  href = "/menu",
}: FoodCardProps) {
  return (
    <Link href={href} className="featured-food-card">
      <div
        className={`featured-food-visual ${visualClass}`}
      >
        {image ? (
          <img src={image} alt={name} loading="lazy" />
        ) : (
          <span aria-hidden="true">{emoji ?? "🍵"}</span>
        )}

        <span className="food-rank">{rank}</span>
      </div>

      <div className="featured-food-info">
        <span className="food-category">{category}</span>

        <h3>{name}</h3>

        <p>{description}</p>

        <span className="food-price">
          Explore menu <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}
