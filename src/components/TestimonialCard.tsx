type TestimonialCardProps = {
  title: string;
  quote: string;
  author: string;
};

export default function TestimonialCard({
  title,
  quote,
  author,
}: TestimonialCardProps) {
  return (
    <div className="rounded-2xl border border-warm-grey/15 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <h3 className="mb-4 font-heading text-lg font-semibold text-dark-text">
        {title}
      </h3>
      <blockquote className="mb-6 italic leading-relaxed text-warm-grey">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <p className="text-sm font-medium text-sage">&mdash; {author}</p>
    </div>
  );
}
