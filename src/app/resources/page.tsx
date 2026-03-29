import Link from "next/link";

export const metadata = {
  title: "Resources | Grief Works",
  description:
    "Videos and articles to help you understand what you're feeling, and what might help.",
};

const videos = [
  {
    title: "Is What I'm Feeling Normal? Sometimes I Feel Like I'm Going Mad",
    href: "/resources/is-what-im-feeling-normal",
  },
  {
    title: "Is There a Right Way to Grieve?",
    href: "/resources/right-way-to-grieve",
  },
  {
    title: "How Do I Live With the Things I Didn't Say?",
    href: "/resources/things-i-didnt-say",
  },
  {
    title: "Grief Has No Deadline",
    href: "/resources/grief-has-no-deadline",
  },
  {
    title: "Can I Grieve Someone Who's Still Alive?",
    href: "/resources/grieve-someone-still-alive",
  },
];

const articles = [
  {
    title: "What Is Grief Doing to Me?",
    href: "/resources/what-is-grief-doing-to-me",
  },
  {
    title: "How Do I Stay Connected to Someone Who's Gone?",
    href: "/resources/stay-connected",
  },
  {
    title: "Why Am I So Tired All the Time?",
    href: "/resources/why-am-i-so-tired",
  },
  {
    title: "How Do I Get Through Each Day?",
    href: "/resources/get-through-each-day",
  },
  {
    title: "A New Year Without Them",
    href: "/resources/new-year-without-them",
  },
];

export default function ResourcesPage() {
  return (
    <div className="bg-cream">
      {/* Hero with background */}
      <section className="relative bg-accent-gold/20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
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

      {/* Videos & Articles — two-column layout */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2">
          {/* Videos column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-warm-grey/60">
              Editor&apos;s Picks
            </p>
            <h2 className="mt-1 font-heading text-2xl font-semibold text-sage">
              Videos
            </h2>
            <div className="mt-6 divide-y divide-warm-grey/15">
              {videos.map((video) => (
                <Link
                  key={video.title}
                  href={video.href}
                  className="flex items-center justify-between gap-4 py-5 text-dark-text transition-colors hover:text-sage"
                >
                  <span className="font-medium">{video.title}</span>
                  <svg
                    className="h-6 w-6 shrink-0 text-warm-grey/40"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z" />
                  </svg>
                </Link>
              ))}
            </div>
            <Link
              href="#"
              className="mt-4 inline-block text-sm font-medium text-sage transition-colors hover:text-sage/80"
            >
              See More
            </Link>
          </div>

          {/* Articles column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-warm-grey/60">
              Editor&apos;s Picks
            </p>
            <h2 className="mt-1 font-heading text-2xl font-semibold text-sage">
              Articles
            </h2>
            <div className="mt-6 divide-y divide-warm-grey/15">
              {articles.map((article) => (
                <Link
                  key={article.title}
                  href={article.href}
                  className="block py-5 font-medium text-dark-text transition-colors hover:text-sage"
                >
                  {article.title}
                </Link>
              ))}
            </div>
            <Link
              href="#"
              className="mt-4 inline-block text-sm font-medium text-sage transition-colors hover:text-sage/80"
            >
              See More
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter / First Step CTA */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl bg-cream p-8 sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-heading text-xl font-semibold text-sage sm:text-2xl">
                Take your first step towards healing
              </h2>
              <p className="mt-2 text-warm-grey">
                Receive Julia&apos;s free powerful practice that has helped
                thousands begin their healing journey. Plus, receive gentle
                weekly advice and support.
              </p>
            </div>
            <form className="flex gap-3" action="#">
              <label htmlFor="resources-email" className="sr-only">
                Email address
              </label>
              <input
                id="resources-email"
                type="email"
                placeholder="Email address"
                required
                className="flex-1 rounded-lg border border-warm-grey/30 bg-white px-4 py-2.5 text-sm text-dark-text placeholder-warm-grey/50 transition-colors focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-sage px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage/90"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
