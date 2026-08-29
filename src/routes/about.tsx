import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Eye, Phone, Target } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionTitle } from "@/components/SectionTitle";
import { CategoryCard } from "@/components/CategoryCard";
import { useEnquiry } from "@/components/EnquiryModal";
import { COMPANY, categories } from "@/data/catalog";
import { Award, Boxes, ShieldCheck, Truck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About GR Enterprises | Packaging Solutions Supplier" },
      {
        name: "description",
        content:
          "GR Enterprises supplies LD, PP and flexo printed bags, stretch films, bubble wrap and BOPP tape to hotels, industries and institutes.",
      },
      { property: "og:title", content: "About GR Enterprises" },
      { property: "og:description", content: "Our mission, vision and commitment to dependable packaging supply." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <section className="cs-page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About Us" }]} />
          <h1 className="cs-h1">About Us</h1>
          <p className="cs-page-lead">
            A packaging solutions supplier built on quality packaging, strong relationships and lasting trust.
          </p>
        </div>
      </section>

      <section className="cs-section">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-7">
              <span className="cs-eyebrow">Who We Are</span>
              <h2 className="cs-h2">Packaging That Protects Your Product and Your Brand</h2>
              <p className="cs-muted">
                {COMPANY.name} supplies flexible packaging materials to hotels, manufacturing units, institutes and
                general suppliers. Our range covers LD and HM bags, woven and laminated PP sacks, multi-colour flexo
                printed bags, stretch films, air bubble rolls and BOPP tapes — everything needed to pack, protect and
                dispatch.
              </p>
              <p className="cs-muted">
                Our strength lies in the basics done well: consistent material quality, honest pricing, accurate order
                fulfilment and a team that responds when you call. Custom sizes, gauges, colours and printing are
                available so your packaging fits your product exactly.
              </p>
            </div>
            <div className="col-lg-5">
              <div className="row g-3">
                <div className="col-sm-6 col-lg-12">
                  <FeatureCard icon={Target} title="Our Mission" text="To deliver dependable, well-priced packaging materials to every business we serve." />
                </div>
                <div className="col-sm-6 col-lg-12">
                  <FeatureCard icon={Eye} title="Our Vision" text="To be the most trusted packaging supply partner in the region, known for quality and service." />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-section cs-section-alt">
        <div className="container">
          <SectionTitle eyebrow="Catalogue" title="Packaging Categories We Supply" />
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
          <SectionTitle eyebrow="Our Promise" title="Why Customers Choose Us" />
          <div className="row g-3 g-lg-4">
            {[
              { icon: Award, title: "Proven Experience", text: "Fifteen years of serving commercial and household customers." },
              { icon: Boxes, title: "One-Stop Catalogue", text: "Cleaners, sanitisers, polishes, mops and consumables together." },
              { icon: ShieldCheck, title: "Genuine Products", text: "Sealed stock sourced only through authorised channels." },
              { icon: Truck, title: "Dependable Supply", text: "Scheduled deliveries and repeat-order management." },
            ].map((f) => (
              <div className="col-md-6 col-lg-3" key={f.title}>
                <FeatureCard icon={f.icon} title={f.title} text={f.text} />
              </div>
            ))}
          </div>

          <div className="row g-3 g-lg-4 mt-1">
            {[
              { value: "10+", label: "Years in business" },
              { value: "100+", label: "Packaging SKUs" },
              { value: "500+", label: "Business customers" },
              { value: "6", label: "Product categories" },
            ].map((s) => (
              <div className="col-6 col-lg-3" key={s.label}>
                <div className="cs-stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-cta">
        <div className="container text-center">
          <h2 className="cs-h2 cs-h2-light">Partner With a Supplier You Can Rely On</h2>
          <p className="cs-cta-text">Share your monthly packaging requirement and we will prepare a tailored quotation.</p>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
            <button className="btn cs-btn-accent px-4" onClick={() => openEnquiry()}>Send Enquiry</button>
            <Link to="/products" className="btn cs-btn-light px-4">
              <Compass size={16} aria-hidden="true" /> Browse Products
            </Link>
            <a className="btn cs-btn-light px-4" href={COMPANY.phoneHref}>
              <Phone size={16} aria-hidden="true" /> Call Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
