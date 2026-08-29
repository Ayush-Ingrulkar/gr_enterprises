import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { X, CheckCircle2 } from "lucide-react";

type EnquiryCtx = { openEnquiry: (productName?: string) => void };

const Ctx = createContext<EnquiryCtx>({ openEnquiry: () => {} });

export const useEnquiry = () => useContext(Ctx);

type Fields = { name: string; company: string; phone: string; email: string; message: string };
const empty: Fields = { name: "", company: "", phone: "", email: "", message: "" };

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState<string | undefined>();
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const openEnquiry = useCallback((productName?: string) => {
    setProduct(productName);
    setValues(empty);
    setErrors({});
    setSent(false);
    setOpen(true);
  }, []);

  const close = () => setOpen(false);

  const validate = () => {
    const e: Partial<Fields> = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(values.phone.replace(/\D/g, "").slice(-10)))
      e.phone = "Enter a valid 10-digit phone number.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Enter a valid email address.";
    if (values.message.trim().length < 10) e.message = "Please describe your requirement (min 10 characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

 const submit = async (ev: React.FormEvent) => {
  ev.preventDefault();

  if (!validate()) return;

  setSubmitting(true);
  setServerError("");

  try {
    const response = await fetch(
      "http://localhost:8081/gr-enterprises/enquiries",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          productName: product || "General Enquiry",
          customerName: values.name,
          company: values.company,
          phone: values.phone,
          email: values.email,
          requirement: values.message,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "Failed to submit enquiry."
      );
    }

    setSent(true);

  } catch (error) {

    console.error("Enquiry submission failed:", error);

    setServerError(
      "Unable to submit your enquiry right now. Please try again."
    );

  } finally {

    setSubmitting(false);
  }
};

  const set = (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: ev.target.value }));

  const value = useMemo(() => ({ openEnquiry }), [openEnquiry]);

  return (
    <Ctx.Provider value={value}>
      {children}
      {open && (
        <div className="cs-modal-backdrop" role="dialog" aria-modal="true" aria-label="Send enquiry">
          <div className="cs-modal">
            <div className="cs-modal-head">
              <div>
                <h2 className="h5 mb-0">Send Enquiry</h2>
                {product && <p className="small mb-0 cs-muted">Product: {product}</p>}
              </div>
              <button type="button" className="cs-icon-btn" onClick={close} aria-label="Close enquiry form">
                <X size={18} />
              </button>
            </div>

            {sent ? (
  <div className="cs-success-screen">

    <div className="cs-confetti">
      <span>🎉</span>
      <span>✨</span>
      <span>🎊</span>
      <span>✨</span>
      <span>🎉</span>
    </div>

    <div className="cs-success-circle">
      <CheckCircle2
        size={58}
        strokeWidth={2.2}
        aria-hidden="true"
      />
    </div>

    <h3 className="cs-success-title">
      Woohoo! 🎉
    </h3>

    <p className="cs-success-message">
      Your enquiry has been received!
    </p>

    <p className="cs-success-subtext">
      Thank you{values.name
        ? `, ${values.name.split(" ")[0]}`
        : ""}.
      {" "}Our team will contact you soon.
    </p>

    {product && (
      <div className="cs-success-product">
        <span>Product</span>
        <strong>{product}</strong>
      </div>
    )}

    <button
      className="btn cs-btn-primary px-5 cs-success-button"
      onClick={close}
    >
      Done
    </button>

  </div>
) : (
              <form className="cs-modal-body" onSubmit={submit} noValidate>
                {serverError && (
                <div className="alert alert-danger" role="alert">
                 {serverError}
                 </div>
        )}
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="eq-name">Name *</label>
                    <input id="eq-name" className="form-control" value={values.name} onChange={set("name")} />
                    {errors.name && <div className="cs-error">{errors.name}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="eq-company">Company</label>
                    <input id="eq-company" className="form-control" value={values.company} onChange={set("company")} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="eq-phone">Phone *</label>
                    <input id="eq-phone" className="form-control" value={values.phone} onChange={set("phone")} />
                    {errors.phone && <div className="cs-error">{errors.phone}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="eq-email">Email *</label>
                    <input id="eq-email" type="email" className="form-control" value={values.email} onChange={set("email")} />
                    {errors.email && <div className="cs-error">{errors.email}</div>}
                  </div>
                  <div className="col-12">
                    <label className="form-label" htmlFor="eq-msg">Requirement *</label>
                    <textarea id="eq-msg" rows={4} className="form-control" value={values.message} onChange={set("message")} />
                    {errors.message && <div className="cs-error">{errors.message}</div>}
                  </div>
                </div>
                <div className="d-flex flex-column flex-sm-row gap-2 mt-4">
                <button
                  type="submit"
                  className="btn cs-btn-accent flex-fill"
                  disabled={submitting}
                >
                  {submitting ? "Submitting..." : "Submit Enquiry"}
                </button>                  
                <button type="button" className="btn cs-btn-outline flex-fill" onClick={close}>Cancel</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
