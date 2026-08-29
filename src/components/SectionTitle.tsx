export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}) {
  return (
    <header className={`cs-section-title ${align === "center" ? "text-center mx-auto" : ""}`}>
      {eyebrow && <span className="cs-eyebrow">{eyebrow}</span>}
      <h2 className="cs-h2">{title}</h2>
      {subtitle && <p className="cs-muted mb-0">{subtitle}</p>}
    </header>
  );
}
