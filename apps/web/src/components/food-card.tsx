
type FoodCardProps = {
  name: string;
  category: string;
  description: string;
  image?: string;
  emoji?: string;
  price?: string;
  rank?: string;
  visualClass?: string;
};

export default function FoodCard({
  name,
  category,
  description,
  image,
  emoji = "🍵",
  price,
  rank,
  visualClass = "",
}: FoodCardProps) {
  return (
    <article className="featured-food-card">
      <div className={`featured-food-visual ${visualClass}`.trim()}>
        {image ? (
          <img src={image} alt={name} loading="lazy" />
        ) : (
          <span aria-hidden="true">{emoji}</span>
        )}

        {rank && <span className="food-rank">{rank}</span>}
      </div>

      <div className="featured-food-info">
        <span className="food-category">{category}</span>
        <h3>{name}</h3>
        <p>{description}</p>
        {price && <p className="food-price">{price}</p>}
      </div>
    </article>
  );
}
