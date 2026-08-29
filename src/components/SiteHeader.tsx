import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X, PackageCheck } from "lucide-react";
import { COMPANY } from "@/data/catalog";
import logoAsset from "@/assets/gr-logo-light.png";
import { useEnquiry } from "./EnquiryModal";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { openEnquiry } = useEnquiry();

  return (
    <header className="cs-header">
      <div className="cs-topbar">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between gap-3 py-2">
            <Link to="/" className="cs-brand" onClick={() => setOpen(false)}>
              <img
                className="cs-brand-logo"
                src={logoAsset}
                alt={`${COMPANY.name} — ${COMPANY.tagline}`}
                width={640}
                height={215}
              />
            </Link>
            <div className="cs-gem d-none d-md-flex">
              <PackageCheck size={18} aria-hidden="true" />
              <span>{COMPANY.subtitle}</span>
            </div>
          </div>
        </div>
      </div>


      <nav className="cs-nav" aria-label="Main navigation">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <ul className="cs-nav-list d-none d-lg-flex">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} activeOptions={{ exact: l.to === "/" }} activeProps={{ className: "is-active" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              className="cs-burger d-lg-none"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label="Toggle navigation menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
              <span>Menu</span>
            </button>

            <div className="d-none d-lg-flex align-items-center gap-2 py-2">
              <button className="btn cs-btn-accent btn-sm" onClick={() => openEnquiry()}>
                Enquiry
              </button>
              <a className="btn cs-btn-ghost btn-sm" href={COMPANY.phoneHref}>
                <Phone size={15} aria-hidden="true" /> {COMPANY.phone}
              </a>
            </div>
          </div>

          {open && (
            <div className="cs-mobile-menu d-lg-none">
              <ul>
                {links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      activeOptions={{ exact: l.to === "/" }}
                      activeProps={{ className: "is-active" }}
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="d-grid gap-2 pb-3">
                <button
                  className="btn cs-btn-accent"
                  onClick={() => {
                    setOpen(false);
                    openEnquiry();
                  }}
                >
                  Enquiry
                </button>
                <a className="btn cs-btn-ghost" href={COMPANY.phoneHref}>
                  <Phone size={15} aria-hidden="true" /> {COMPANY.phone}
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
