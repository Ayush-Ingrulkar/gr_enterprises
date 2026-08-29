import type { LucideIcon } from "lucide-react";

export function FeatureCard({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <div className="cs-feature-card h-100">
      <span className="cs-feature-icon" aria-hidden="true">
        <Icon size={22} />
      </span>
      <h3 className="cs-feature-title">{title}</h3>
      <p className="cs-muted mb-0">{text}</p>
    </div>
  );
}
