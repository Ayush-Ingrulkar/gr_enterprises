import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  Boxes,
  Building2,
  CheckCircle2,
  Factory,
  Handshake,
  Hotel,
  IndianRupee,
  Landmark,
  Layers,
  Phone,
  School,
  ShieldCheck,
  Store,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import heroImage from "@/assets/hero-packaging.jpg";
import promoPallet from "@/assets/promo-pallet.jpg";
import promoSupply from "@/assets/promo-supply.jpg";
import { SectionTitle } from "@/components/SectionTitle";
import { FeatureCard } from "@/components/FeatureCard";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { useEnquiry } from "@/components/EnquiryModal";
import { COMPANY, categories, featuredProducts } from "@/data/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GR Enterprises | Packaging Solutions & Bulk Bag Supplier" },
      {
        name: "description",
        content:
          "GR Enterprises supplies LD, PP and HM flexo printed bags, stretch films, bubble wrap rolls and BOPP tape to hotels, industries and institutes. Send an enquiry today.",
      },
      { property: "og:title", content: "GR Enterprises — Packaging Solutions" },
      {
        property: "og:description",
        content: "Hotel, industrial, institute and general packaging suppliers. Bulk sizes, custom printing, timely delivery.",
      },
    ],
  }),
  component: Home,
});

const clients = [
  { icon: Hotel, label: "Hotels & Restaurants" },
  { icon: Factory, label: "Industries" },
  { icon: Landmark, label: "Institutes" },
  { icon: Building2, label: "Offices" },
  { icon: School, label: "Schools & Colleges" },
  { icon: UtensilsCrossed, label: "Food Processing" },
  { icon: Store, label: "General Trade" },
];

function Home() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <section className="cs-hero">
        <img className="cs-hero-img" src={heroImage} alt="Warehouse stocked with packaging bags, stretch film and tape" width={1600} height={900} />
        <div className="cs-hero-overlay" />
        <div className="container cs-hero-inner">
          <div className="row">
            <div className="col-lg-7">
              <span className="cs-eyebrow cs-eyebrow-light">{COMPANY.subtitle}</span>
              <h1 className="cs-hero-title">Your Trusted Partner for Quality Packaging Solutions</h1>
              <p className="cs-hero-text">
                LD, PP &amp; HM flexo printed bags, stretch films, bubble wrap rolls and BOPP tape — supplied in bulk
                with custom sizes and printing.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-2">
                <Link to="/products" className="btn cs-btn-accent px-4">Explore Products</Link>
                <button className="btn cs-btn-light px-4" onClick={() => openEnquiry()}>Send Enquiry</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-section cs-section-tight">
        <div className="container">
          <div className="row g-3 g-lg-4">
            {[
              { icon: ShieldCheck, title: "Premium Quality", text: "Consistent gauge, strength and finish on every consignment." },
              { icon: IndianRupee, title: "Best Prices", text: "Factory-direct bulk rates for regular and contract buyers." },
              { icon: Truck, title: "Timely Delivery", text: "Planned dispatch schedules that keep your line running." },
              { icon: Handshake, title: "Customer Satisfaction", text: "Responsive service and long-term supply relationships." },
            ].map((f) => (
              <div className="col-md-6 col-lg-3" key={f.title}>
                <FeatureCard icon={f.icon} title={f.title} text={f.text} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section cs-section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Categories"
            title="Shop by Category"
            subtitle="Everything you need to pack, protect and dispatch — in one place."
          />
          <div className="row g-3 g-lg-4">
            {categories.map((c) => (
              <div className="col-6 col-md-4 col-lg-3 col-xl-2" key={c.slug}>
                <CategoryCard category={c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <span className="cs-eyebrow">About Us</span>
              <h2 className="cs-h2">Packaging Materials for Hotels, Industries &amp; Institutes</h2>
              <p className="cs-muted">
                {COMPANY.name} supplies a complete range of flexible packaging — from woven PP sacks and printed HM
                bags to stretch film, bubble wrap and carton sealing tape. We work with hotels, manufacturing units,
                institutes and general suppliers who need dependable stock, month after month.
              </p>
              <p className="cs-muted">
                Custom sizes, gauges, colours and multi-colour flexo printing are available on order, so your packaging
                carries your brand and fits your product exactly.
              </p>
              <Link to="/about" className="btn cs-btn-primary px-4">Learn More</Link>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                {[
                  { icon: Award, title: "Trusted Supplier", text: "A dependable name for hotel and industrial packaging." },
                  { icon: Layers, title: "Complete Range", text: "Bags, films, wraps and tapes from a single vendor." },
                  { icon: CheckCircle2, title: "Custom Printing", text: "Up to six-colour flexo printing on bags and tape." },
                  { icon: Truck, title: "Reliable Fulfilment", text: "Bulk stock, planned deliveries and repeat orders." },
                ].map((b) => (
                  <div className="col-sm-6" key={b.title}>
                    <FeatureCard icon={b.icon} title={b.title} text={b.text} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-section cs-section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Best Sellers"
            title="Featured Products"
            subtitle="Items regularly ordered by our hotel, industrial and institutional customers."
          />
          <div className="row g-3 g-lg-4">
            {featuredProducts.map((p) => (
              <div className="col-6 col-lg-4 col-xl-3" key={p.slug}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link to="/products" className="btn cs-btn-outline px-4">View All Products</Link>
          </div>
        </div>
      </section>

      <section className="cs-section">
        <div className="container">
          <SectionTitle eyebrow="Showcase" title="Product Categories in Focus" />
          <div className="row g-3 g-lg-4">
            <div className="col-lg-8">
              <PromoCard
                image={promoPallet}
                title="Pallet Wrapping"
                text="Hand and machine grade stretch films for secure transit."
                className="cs-promo-lg"
              />
            </div>
            <div className="col-lg-4">
              <PromoCard image={promoSupply} title="Hotel Supplies" text="Liners, garbage bags and daily consumables." className="cs-promo-tall" />
            </div>
            <div className="col-md-6">
              <PromoCard image={categories[0]!.image} title="LD Bags" text="Liners, garbage bags and HM carry bags." />
            </div>
            <div className="col-md-6">
              <PromoCard image={categories[1]!.image} title="PP Bags" text="Woven, laminated and BOPP laminated sacks." />
            </div>
            <div className="col-12">
              <PromoCard image={categories[5]!.image} title="BOPP Tape & Bubble Wrap" text="Sealing and protection for every carton you ship." className="cs-promo-wide" />
            </div>
          </div>
        </div>
      </section>

      <section className="cs-section cs-section-alt">
        <div className="container">
          <SectionTitle eyebrow="Our Strengths" title="Why Choose Us?" />
          <div className="row g-3 g-lg-4">
            {[
              { icon: ShieldCheck, title: "Quality Packaging", text: "Materials tested for strength, clarity and adhesion." },
              { icon: IndianRupee, title: "Competitive Pricing", text: "Bulk rates that keep your packaging costs predictable." },
              { icon: Boxes, title: "Wide Product Selection", text: "One supplier for bags, films, wraps and tapes." },
              { icon: Handshake, title: "Lasting Trust", text: "Strong relationships built on consistent service." },
            ].map((f) => (
              <div className="col-md-6 col-lg-3" key={f.title}>
                <FeatureCard icon={f.icon} title={f.title} text={f.text} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section">
        <div className="container">
          <SectionTitle eyebrow="Who We Serve" title="Packaging Solutions for Every Sector" />
          <div className="row g-3 justify-content-center">
            {clients.map((c) => (
              <div className="col-6 col-sm-4 col-lg-3" key={c.label}>
                <div className="cs-client-card">
                  <c.icon size={22} aria-hidden="true" />
                  <span>{c.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section cs-section-alt">
        <div className="container">
          <SectionTitle eyebrow="Testimonials" title="What Our Customers Say" />
          <div className="row g-3 g-lg-4">
            {[
              { name: "Rakesh Menon", company: "Purchase Head, Sunview Industries", quote: "Stretch film quality is consistent and dispatches are always on schedule. They understand industrial requirements." },
              { name: "Priya Deshmukh", company: "Materials Manager, Hotel Amrit", quote: "Liners, garbage bags and tapes all come from one vendor now. Pricing is fair and service is prompt." },
              { name: "Sandeep Kulkarni", company: "Admin Officer, Shree Institute", quote: "Custom printed bags were delivered exactly as approved. Very easy team to work with." },
            ].map((t) => (
              <div className="col-lg-4" key={t.name}>
                <TestimonialCard {...t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-cta">
        <div className="container text-center">
          <h2 className="cs-h2 cs-h2-light">Looking for a Reliable Packaging Supplier?</h2>
          <p className="cs-cta-text">{COMPANY.motto}</p>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
            <button className="btn cs-btn-accent px-4" onClick={() => openEnquiry()}>Send Enquiry</button>
            <a className="btn cs-btn-light px-4" href={COMPANY.phoneHref}>
              <Phone size={16} aria-hidden="true" /> Call Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function PromoCard({
  image,
  title,
  text,
  className = "",
}: {
  image: string;
  title: string;
  text: string;
  className?: string;
}) {
  return (
    <Link to="/products" className={`cs-promo ${className}`}>
      <img src={image} alt={title} loading="lazy" />
      <span className="cs-promo-body">
        <span className="cs-promo-title">{title}</span>
        <span className="cs-promo-text">{text}</span>
        <span className="cs-promo-cta">View Products</span>
      </span>
    </Link>
  );
}
