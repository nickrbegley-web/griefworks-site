import Link from "next/link";

export const metadata = {
  title: "Resources | Grief Works",
  description:
    "Videos and articles to help you understand what you're feeling, and what might help.",
};

const articles = [
  {
    title: "Grief and Infertility",
    category: "Understanding Grief",
    excerpt:
      "Exploring the unique grief that comes with infertility and how to navigate the emotional landscape.",
  },
  {
    title: "What is Grief?",
    category: "Understanding Grief",
    excerpt:
      "A look at what grief really is, beyond the common misconceptions, and why it affects us so deeply.",
  },
  {
    title: "What is Complicated Grief?",
    category: "Understanding Grief",
    excerpt:
      "When grief becomes prolonged and overwhelming, it may be complicated grief. Learn the signs and how to seek help.",
  },
  {
    title: "Grief vs Depression",
    category: "Understanding Grief",
    excerpt:
      "Grief and depression can look similar but require different approaches. Understand the key differences.",
  },
];

export default function ResourcesPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-3xl font-semibold text-dark-text sm:text-4xl lg:text-5xl">
            Resources
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-warm-grey">
            Videos and articles to help you understand what you&apos;re feeling,
            and what might help.
          </p>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-heading text-xl font-semibold text-dark-text sm:text-2xl">
            Stay updated
          </h2>
          <p className="mt-2 text-warm-grey">
            Sign up for our newsletter to receive the latest grief support
            resources directly to your inbox.
          </p>
          <form
            className="mt-6 flex gap-3"
            action="#"
          >
            <label htmlFor="resources-email" className="sr-only">
              Email address
            </label>
            <input
              id="resources-email"
              type="email"
              placeholder="Your email"
              required
              className="flex-1 rounded-lg border border-warm-grey/30 bg-white px-4 py-2.5 text-sm text-dark-text placeholder-warm-grey/50 transition-colors focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-sage px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage/90"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Articles */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 sm:grid-cols-2">
            {articles.map((article) => (
              <article
                key={article.title}
                className="group flex flex-col rounded-2xl border border-warm-grey/15 bg-white overflow-hidden shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Image placeholder */}
                <div className="flex h-48 items-center justify-center bg-warm-grey/10">
                  <span className="text-sm text-warm-grey">Article image</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-sage">
                    {article.category}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-dark-text group-hover:text-sage transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-warm-grey">
                    {article.excerpt}
                  </p>
                  <Link
                    href="#"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sage transition-colors hover:text-sage/80"
                  >
                    Read more
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
