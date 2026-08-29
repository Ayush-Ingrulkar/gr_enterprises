import { createFileRoute, notFound } from "@tanstack/react-router";
import { CheckCircle2, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCard } from "@/components/ProductCard";
import { useEnquiry } from "@/components/EnquiryModal";
import { COMPANY, categoryName, products, type Product } from "@/data/catalog";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }): { product: Product } => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product unavailable" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    return {
      meta: [
        { title: `${product.name} | GR Enterprises` },
        { name: "description", content: product.short },
        { property: "og:title", content: product.name },
        { property: "og:description", content: product.short },
      ],
    };
  },
  component: ProductDetails,
});

function ProductDetails() {
  const { product } = Route.useLoaderData() as { product: Product };
  const { openEnquiry } = useEnquiry();
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <section className="cs-page-head cs-page-head-sm">
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Products", to: "/products" }, { label: product.name }]}
          />
        </div>
      </section>

      <section className="cs-section cs-section-tight">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-6">
              <div className="cs-gallery-main">
                <img src={product.image} alt={product.name} width={800} height={800} />
              </div>
              <div className="row g-2 mt-2">
                {[0, 1, 2].map((i) => (
                  <div className="col-4" key={i}>
                    <div className="cs-gallery-thumb">
                      <img src={product.image} alt={`${product.name} view ${i + 1}`} loading="lazy" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <span className="cs-chip">{categoryName(product.category)}</span>
              <h1 className="cs-h1 cs-h1-sm">{product.name}</h1>
              <p className="cs-muted">{product.description}</p>

              <h2 className="cs-h4">Key Features</h2>
              <ul className="cs-feature-list">
                {product.features.map((f) => (
                  <li key={f}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <h2 className="cs-h4">Available Sizes</h2>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {product.sizes.map((s) => (
                  <span className="cs-size" key={s}>{s}</span>
                ))}
              </div>

              <div className="d-flex flex-column flex-sm-row gap-2">
                <button className="btn cs-btn-accent px-4" onClick={() => openEnquiry(product.name)}>
                  Send Enquiry
                </button>
                <a className="btn cs-btn-outline px-4" href={COMPANY.phoneHref}>
                  <Phone size={16} aria-hidden="true" /> Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="cs-section cs-section-alt">
          <div className="container">
            <h2 className="cs-h2 mb-4">Related Products</h2>
            <div className="row g-3 g-lg-4">
              {related.map((p) => (
                <div className="col-6 col-lg-3" key={p.slug}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
