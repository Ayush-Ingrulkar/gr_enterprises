import { Star } from "lucide-react";

export function TestimonialCard({
  name,
  company,
  quote,
  rating = 5,
}: {
  name: string;
  company: string;
  quote: string;
  rating?: number;
}) {
  return (
    <figure className="cs-testimonial h-100">
      <div className="cs-stars" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={16} fill={i < rating ? "currentColor" : "none"} aria-hidden="true" />
        ))}
      </div>
      <blockquote className="mb-3">“{quote}”</blockquote>
      <figcaption>
        <span className="cs-testimonial-name">{name}</span>
        <span className="cs-muted d-block small">{company}</span>
      </figcaption>
    </figure>
  );
}
