import Link from "next/link";

const columns = [
  {
    heading: "Support & Resources",
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Grief Assessment", href: "/grief-assessment" },
      { label: "Live Sessions", href: "/live-sessions" },
      { label: "Resources", href: "/resources" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    heading: "About Grief Works",
    links: [
      { label: "About us", href: "/about" },
      { label: "Julia Samuel MBE", href: "/julia-samuel" },
      { label: "Testimonials", href: "/testimonials" },
    ],
  },
  {
    heading: "Your Safety & Rights",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      {
        label: "Try Risk Free - Money Back Guarantee",
        href: "/money-back-guarantee",
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-dark-text text-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top section: logo + columns + newsletter */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Logo */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="font-heading text-xl tracking-wide text-white"
            >
              Grief Works
            </Link>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6">
            {columns.map((col) => (
              <div key={col.heading}>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/70">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/80 transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="mb-2 font-heading text-lg font-semibold text-white">
              Stay connected
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-cream/70">
              Subscribe to the Grief Works newsletter for guidance, resources,
              and stories of hope delivered straight to your inbox.
            </p>
            <form
              className="flex gap-3"
              action="#"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Your email"
                required
                className="flex-1 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-cream/50 transition-colors focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-sage px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-sage/90"
              >
                Sign up
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-10 border-white/10" />

        {/* Bottom section */}
        <div className="flex flex-col gap-4 text-center text-xs leading-relaxed text-cream/60 sm:text-sm">
          <p>Grief Works &copy; 2025</p>
          <p className="mx-auto max-w-2xl">
            Every month we make a number of memberships available for free for
            people who can&apos;t afford it. Please,{" "}
            <Link
              href="/contact"
              className="text-cream/80 underline transition-colors hover:text-white"
            >
              contact us
            </Link>{" "}
            if you need one.
          </p>
        </div>
      </div>
    </footer>
  );
}
