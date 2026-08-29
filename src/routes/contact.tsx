import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { COMPANY } from "@/data/catalog";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact GR Enterprises | Packaging Enquiries" },
      {
        name: "description",
        content:
          "Call, email or send an enquiry for bulk packaging requirements — bags, stretch film, bubble wrap and BOPP tape.",
      },
      { property: "og:title", content: "Contact GR Enterprises" },
      { property: "og:description", content: "Reach our team for quotations, bulk pricing and custom printing." },
    ],
  }),
  component: ContactPage,
});

type Fields = { name: string; email: string; phone: string; company: string; subject: string; message: string };
const empty: Fields = { name: "", email: "", phone: "", company: "", subject: "", message: "" };

function ContactPage() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Partial<Fields> = {};
    if (!values.name.trim()) err.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) err.email = "Enter a valid email address.";
    if (!/^[6-9]\d{9}$/.test(values.phone.replace(/\D/g, "").slice(-10))) err.phone = "Enter a valid 10-digit phone number.";
    if (!values.subject.trim()) err.subject = "Please add a subject.";
    if (values.message.trim().length < 10) err.message = "Please describe your requirement (min 10 characters).";
    setErrors(err);
    if (Object.keys(err).length === 0) {
      setSent(true);
      setValues(empty);
    }
  };

  return (
    <>
      <section className="cs-page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact Us" }]} />
          <h1 className="cs-h1">Contact Us</h1>
          <p className="cs-page-lead">
            Tell us what packaging you need and our team will respond with sizes, samples and bulk pricing.
          </p>
        </div>
      </section>

      <section className="cs-section">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-5">
              <div className="cs-contact-panel">
                <h2 className="cs-h4">Reach Us</h2>
                <ul className="cs-contact-list">
                  <li>
                    <MapPin size={18} aria-hidden="true" />
                    <div>
                      <strong>Address</strong>
                      <span>{COMPANY.address}</span>
                    </div>
                  </li>
                  <li>
                    <Phone size={18} aria-hidden="true" />
                    <div>
                      <strong>Phone</strong>
                      <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
                      <a href={COMPANY.phoneAltHref}>{COMPANY.phoneAlt}</a>
                    </div>
                  </li>
                  <li>
                    <Mail size={18} aria-hidden="true" />
                    <div>
                      <strong>Email</strong>
                      <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                    </div>
                  </li>
                  <li>
                    <Clock size={18} aria-hidden="true" />
                    <div>
                      <strong>Business Hours</strong>
                      <span>{COMPANY.hours}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="cs-form-card">
                <h2 className="cs-h4">Send Us an Enquiry</h2>
                {sent && (
                  <div className="cs-success" role="status">
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>Thank you — your enquiry has been recorded. Our team will contact you shortly.</span>
                  </div>
                )}
                <form onSubmit={submit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="c-name">Name *</label>
                      <input id="c-name" className="form-control" value={values.name} onChange={set("name")} />
                      {errors.name && <div className="cs-error">{errors.name}</div>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="c-email">Email *</label>
                      <input id="c-email" type="email" className="form-control" value={values.email} onChange={set("email")} />
                      {errors.email && <div className="cs-error">{errors.email}</div>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="c-phone">Phone *</label>
                      <input id="c-phone" className="form-control" value={values.phone} onChange={set("phone")} />
                      {errors.phone && <div className="cs-error">{errors.phone}</div>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="c-company">Company</label>
                      <input id="c-company" className="form-control" value={values.company} onChange={set("company")} />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="c-subject">Subject *</label>
                      <input id="c-subject" className="form-control" value={values.subject} onChange={set("subject")} />
                      {errors.subject && <div className="cs-error">{errors.subject}</div>}
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="c-message">Message *</label>
                      <textarea id="c-message" rows={5} className="form-control" value={values.message} onChange={set("message")} />
                      {errors.message && <div className="cs-error">{errors.message}</div>}
                    </div>
                  </div>
                  <button type="submit" className="btn cs-btn-accent px-4 mt-4">Submit Enquiry</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
