import { Link } from "@tanstack/react-router";
import type { Category } from "@/data/catalog";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      to="/products"
      search={{ category: category.slug }}
      className="cs-category-card h-100"
      aria-label={`View products in ${category.name}`}
    >
      <span className="cs-category-media">
        <img src={category.image} alt={category.name} loading="lazy" width={800} height={800} />
      </span>
      <span className="cs-category-name">{category.name}</span>
      <span className="cs-category-link">View Products</span>
    </Link>
  );
}
