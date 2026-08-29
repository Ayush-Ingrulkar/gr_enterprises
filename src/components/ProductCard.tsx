import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/catalog";
import { categoryName } from "@/data/catalog";
import { useEnquiry } from "./EnquiryModal";

export function ProductCard({ product }: { product: Product }) {
  const { openEnquiry } = useEnquiry();

  return (
    <article className="cs-product-card h-100">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="cs-product-media"
        aria-label={`View details of ${product.name}`}
      >
        <img src={product.image} alt={product.name} loading="lazy" width={800} height={800} />
      </Link>
      <div className="cs-product-body">
        <span className="cs-chip">{categoryName(product.category)}</span>
        <h3 className="cs-product-title">{product.name}</h3>
        <p className="cs-muted cs-clamp-2">{product.short}</p>
        <div className="cs-product-actions">
          <Link to="/products/$slug" params={{ slug: product.slug }} className="btn cs-btn-primary btn-sm flex-fill">
            View Details
          </Link>
          <button className="btn cs-btn-accent btn-sm flex-fill" onClick={() => openEnquiry(product.name)}>
            Send Enquiry
          </button>
        </div>
      </div>
    </article>
  );
}
