import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/data/catalog";

type ProductSearch = { category?: string | undefined };

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>): ProductSearch => ({
    category: typeof search["category"] === "string" ? (search["category"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Packaging Products Catalogue | GR Enterprises" },
      {
        name: "description",
        content:
          "Browse LD and HM bags, PP woven sacks, flexo printed bags, stretch films, bubble wrap rolls and BOPP tapes in bulk sizes.",
      },
      { property: "og:title", content: "Packaging Products Catalogue" },
      { property: "og:description", content: "Packaging materials for hotels, industries, institutes and general suppliers." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category } = Route.useSearch();
  const [active, setActive] = useState<string>(category ?? "all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (active === "all" || p.category === active) &&
        (!q || p.name.toLowerCase().includes(q) || p.short.toLowerCase().includes(q)),
    );
  }, [active, query]);

  return (
    <>
      <section className="cs-page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Products" }]} />
          <h1 className="cs-h1">Our Products</h1>
          <p className="cs-page-lead">
            A complete range of packaging materials available in standard and custom sizes, with printing on order.
            Filter by category or search to find what you need.
          </p>
        </div>
      </section>

      <section className="cs-section">
        <div className="container">
          <div className="cs-filter-bar">
            <div className="cs-filter-chips" role="group" aria-label="Filter products by category">
              <button className={`cs-filter ${active === "all" ? "is-active" : ""}`} onClick={() => setActive("all")}>
                All Products
              </button>
              {categories.map((c) => (
                <button
                  key={c.slug}
                  className={`cs-filter ${active === c.slug ? "is-active" : ""}`}
                  onClick={() => setActive(c.slug)}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="cs-search">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                aria-label="Search products"
                placeholder="Search products…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <p className="cs-muted small mb-3">
            Showing {filtered.length} of {products.length} products
          </p>

          {filtered.length === 0 ? (
            <div className="cs-empty">
              <p className="mb-0">No products match your search. Try a different keyword or category.</p>
            </div>
          ) : (
            <div className="row g-3 g-lg-4">
              {filtered.map((p) => (
                <div className="col-6 col-lg-4 col-xl-3" key={p.slug}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
