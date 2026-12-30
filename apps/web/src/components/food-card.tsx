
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
    <Link href={href} className="featured-food-link">
      <article className={`food-card ${visualClass}`}>
        <div className="food-card-visual">
          {image ? (
            <img src={image} alt={name} />
          ) : (
            <span aria-hidden="true">{emoji ?? "🍵"}</span>
          )}
          <span className="food-card-rank">{rank}</span>
        </div>

        <div className="food-card-content">
          <span className="food-card-category">{category}</span>
          <h3>{name}</h3>
          <p>{description}</p>
          <span className="food-card-link">
            Explore menu <span aria-hidden="true">↗</span>
          </span>
        </div>
      </article>
    </Link>
  );
}
