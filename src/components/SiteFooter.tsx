import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, categories } from "@/data/catalog";
import logoDark from "@/assets/gr-logo-dark.png";
import { useEnquiry } from "./EnquiryModal";

export function SiteFooter() {
  const { openEnquiry } = useEnquiry();

  return (
    <footer className="cs-footer">
      <div className="container">
        <div className="row g-4 py-5">
          <div className="col-lg-4 col-md-6">
            <img
              className="cs-footer-logo"
              src={logoDark}
              alt={`${COMPANY.name} — ${COMPANY.tagline}`}
              width={640}
              height={215}
            />
            <p className="cs-footer-text">
              Your trusted partner for LD, PP &amp; HM flexo printed bags, stretch films, bubble wrap rolls and BOPP
              tape — serving hotels, industries, institutes and general trade.
            </p>
            <ul className="cs-footer-contact">
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={COMPANY.phoneAltHref}>{COMPANY.phoneAlt}</a>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </li>
            </ul>
          </div>


          <div className="col-lg-2 col-md-6 col-6">
            <h3 className="cs-footer-title">Quick Links</h3>
            <ul className="cs-footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 col-6">
            <h3 className="cs-footer-title">Product Categories</h3>
            <ul className="cs-footer-links">
              {categories.slice(0, 7).map((c) => (
                <li key={c.slug}>
                  <Link to="/products" search={{ category: c.slug }}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h3 className="cs-footer-title">Enquiries</h3>
            <p className="cs-footer-text mb-3">
              Share your packaging requirement and our team will respond with sizes, samples and bulk pricing.
            </p>

            <button className="btn cs-btn-accent w-100 mb-3" onClick={() => openEnquiry()}>
              Send Enquiry
            </button>
            <div className="cs-social">
              <a href="https://www.facebook.com/gaurav.muchande" aria-label="Facebook"><Facebook size={16} /></a>
              <a href="https://www.instagram.com/gr_enterprises788/" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="https://www.linkedin.com/in/gr-enterprises-796b5b42a/" aria-label="LinkedIn"><Linkedin size={16} /></a>
            </div>
          </div>
        </div>

        <div className="cs-footer-bottom">
          <p className="mb-0">© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="d-flex gap-3">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
