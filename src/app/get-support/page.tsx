import Link from "next/link";
import Button from "@/components/Button";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata = {
  title: "Get Support | Grief Works",
  description:
    "Explore Grief Works support options — guided sessions with Julia Samuel MBE, live counselling, community groups, and more.",
};

const aboutCredentials = [
  "35+ years of clinical experience",
  "Former Vice President of BACP",
  "Bestselling author",
  "Awarded MBE for services to bereaved children",
  "Founder of Child Bereavement UK",
];

const selfPacedFeatures = [
  "28 guided sessions with Julia Samuel",
  "Tools for difficult moments",
  "Daily strength building exercises",
  "Always accessible — anytime, anywhere",
];

const humanConnectionFeatures = [
  "Daily live sessions",
  "Monthly Q&A with Julia Samuel",
  "Healing Circles — weekly group meet-ups",
  "Professional grief support — 1-to-1 chat with counsellors",
];

const benefits = [
  "Less pain & more acceptance",
  "Find hope again",
  "Release guilt",
  "Feel less alone",
  "Cope with difficult emotions",
];

const valueRows = [
  {
    feature: "28 guided sessions with Julia Samuel — 7hrs expert-led content",
    cost: "£90/month",
  },
  { feature: "60+ tools for emotional relief", cost: "£15/month" },
  {
    feature: "1-to-1 live chat with bereavement counsellors",
    cost: "£75/month",
  },
  { feature: "Monthly Live Q&A with Julia Samuel", cost: "£15/month" },
  { feature: "Weekly group meet-ups", cost: "£40/month" },
  { feature: "Daily live meditations", cost: "£30/month" },
  { feature: "Morning & evening reflections", cost: "£5/month" },
  { feature: "Supportive private community", cost: "£20/month" },
];

const guaranteeSteps = [
  {
    step: 1,
    title: "Sign Up and Get Started",
    description: "Create your account and begin your healing journey.",
  },
  {
    step: 2,
    title: "Try Digital Support",
    description: "Be guided through 28 sessions designed by Julia Samuel.",
  },
  {
    step: 3,
    title: "Try Live Support",
    description:
      "Experience daily connection, weekly groups, and professional counsellors.",
  },
  {
    step: 4,
    title: "Contact Us",
    description:
      "Not for you? Email us for a full refund — no questions asked.",
  },
];

export default function GetSupportPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm text-warm-grey">
                We&apos;ve so sorry your partner died.
              </p>
              <h1 className="mt-3 font-heading text-3xl font-semibold leading-tight text-dark-text sm:text-4xl lg:text-5xl">
                We&apos;re here for you. You don&apos;t need to go through this
                alone.
              </h1>
              <p className="mt-4 leading-relaxed text-warm-grey">
                We believe you should get your love, your traditions, and your
                place in life with those who share your grief, so you don&apos;t
                have to feel so alone and invisible. And we&apos;re here to
                support you through this.
              </p>
              <div className="mt-8 flex flex-col items-start gap-4">
                <Button href="#pricing" size="lg">
                  Try Now
                </Button>
                <p className="text-sm text-warm-grey">
                  30-day money-back guarantee
                </p>
              </div>
            </div>
            {/* Hero image placeholder */}
            <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-warm-grey/10">
              <span className="text-sm text-warm-grey">Photo of Julia</span>
            </div>
          </div>
        </div>
      </section>

      {/* App Store Reviews */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="mb-6 text-center text-sm font-medium text-dark-text">
            Multiple awards from Apple
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                stars: 5,
                title: "Deeply Comforting",
                text: "My husband's grief was overwhelming. He's only on the 3rd of 12 chapters. I told him to stop and go back to chapter 1. He sighed with relief. Could barely read it initially, and should I've insisted. Over time he has told me of several insights into his situation that I've had it not been for Grief Works.",
                author: "Sara",
              },
              {
                stars: 5,
                title: "From Despair to Hope",
                text: "After my mum of 25 years died last year, I felt hopeless. I went from despair to hope, learning to cope with grief. Moving from dark moments to healing through soothing moments. Beautiful.",
                author: "Mary",
              },
            ].map((review) => (
              <div
                key={review.title}
                className="rounded-xl border border-warm-grey/15 bg-cream p-6"
              >
                <div className="mb-2 flex gap-0.5">
                  {Array.from({ length: review.stars }).map((_, i) => (
                    <svg
                      key={i}
                      className="h-4 w-4 text-accent-gold"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <h3 className="font-semibold text-dark-text">{review.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-warm-grey">
                  {review.text}
                </p>
                <p className="mt-3 text-xs text-warm-grey">{review.author}</p>
              </div>
            ))}
            <div className="flex flex-col items-center justify-center rounded-xl border border-warm-grey/15 bg-cream p-6 text-center">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 text-accent-gold"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mt-2 text-lg font-bold text-dark-text">
                3,000+ Reviews
              </p>
              <p className="text-sm text-warm-grey">Incredible Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Long Testimonial */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <blockquote className="text-lg italic leading-relaxed text-dark-text">
            &ldquo;You helped me after my husband died. I was so very lost. I
            was stuck in a bottomless pit of despair. Suddenly, I did not feel
            so terribly alone. Every night, I sat in bed listening to each
            day&apos;s &lsquo;lessons&rsquo;. You were my safe and reassuring
            guide. You have given me strength. Thank you from the bottom of my
            heart.&rdquo;
          </blockquote>
          <p className="mt-4 text-sm font-medium text-sage">&mdash; Christa</p>
        </div>
      </section>

      {/* About Julia */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-10 md:grid-cols-2">
            {/* Photo placeholder */}
            <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-warm-grey/10">
              <span className="text-sm text-warm-grey">Photo of Julia</span>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
                Julia Samuel MBE, has experience you can trust
              </h2>
              <p className="mt-4 text-warm-grey">
                She is one of the world&apos;s most respected grief psychotherapists
                with 35 years of experience.
              </p>
              <ul className="mt-6 space-y-3">
                {aboutCredentials.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-warm-grey"
                  >
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-sage"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Support Types */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            We want to make sure your support matches your needs
          </h2>
          <p className="mb-12 text-center text-warm-grey">
            Whether you want only live connection, self-paced sessions, interest-driven tools and counselling,
            or a caring community, our support mirrors your needs, right where you&apos;re at.
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            {/* Self-Paced */}
            <div className="rounded-2xl border border-warm-grey/15 bg-white p-8 shadow-sm">
              <h3 className="font-heading text-xl font-semibold text-dark-text">
                Self-Paced Healing
              </h3>
              <ul className="mt-6 space-y-4">
                {selfPacedFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-warm-grey">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-sage"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {/* Human Connection */}
            <div className="rounded-2xl border border-sage/30 bg-sage/5 p-8 shadow-sm">
              <h3 className="font-heading text-xl font-semibold text-dark-text">
                Human Connection
              </h3>
              <ul className="mt-6 space-y-4">
                {humanConnectionFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-warm-grey">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-sage"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            How Grief Works helps you heal
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {benefits.map((b) => (
              <span
                key={b}
                className="rounded-full bg-sage/10 px-6 py-3 text-sm font-medium text-dark-text"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* In Their Own Words - Testimonials */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            In their own words
          </h2>
          <p className="mb-10 text-center text-warm-grey">
            I hear from others sharing in their healing journey every day. Here are some of the most
            powerful things people have shared with me.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                quote:
                  "Losing my husband left me lost. Julia, Nick and the community became true companions through it. No emotion was too much, too intense, too overwhelming.",
                author: "Pat",
              },
              {
                quote:
                  "I lost my mum so I've lain here, grief stricken at turning 50 without my gorgeous mum. I guess I'm in shock, as perhaps that's the only feeling I've had in the 6 months.",
                author: "Libby",
              },
              {
                quote:
                  "I came to this life is like, I was lost without you. I used to live Grief Works again. It's given me real comfort, strength, and the light's never been dimmer, and the days.",
                author: "Edna",
              },
            ].map((t) => (
              <blockquote
                key={t.author}
                className="rounded-2xl border border-warm-grey/15 bg-white p-6 shadow-sm"
              >
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className="h-4 w-4 text-accent-gold"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm italic leading-relaxed text-dark-text">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="mt-3 text-xs font-medium text-sage">
                  &mdash; {t.author}
                </p>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Value Comparison Table */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            Everything you need to heal, all in one supportive place
          </h2>
          <div className="overflow-hidden rounded-2xl border border-warm-grey/15 bg-white">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-warm-grey/10 bg-sage/5">
                  <th className="px-6 py-4 text-sm font-semibold text-dark-text">
                    What you&apos;ll get
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-dark-text">
                    Typical Cost
                  </th>
                </tr>
              </thead>
              <tbody>
                {valueRows.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-warm-grey/10 last:border-b-0"
                  >
                    <td className="px-6 py-4 text-sm text-warm-grey">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium text-dark-text">
                      {row.cost}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-sage/5">
                  <td className="px-6 py-4 text-sm font-semibold text-dark-text">
                    Total Value: £290/month = £3,480/year
                  </td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing Card */}
      <section id="pricing" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-lg">
          <div className="rounded-2xl border-2 border-sage bg-cream p-8 text-center shadow-lg sm:p-10">
            <div className="mb-4 flex flex-wrap justify-center gap-2">
              {["Comprehensive", "Expert-led", "24/7 support"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-sage/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-sage"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-4 text-warm-grey">
              For less than the cost of a single therapy session per month
            </p>
            <p className="mt-6 font-heading text-5xl font-bold text-dark-text">
              £29
              <span className="text-lg font-normal text-warm-grey">/month</span>
            </p>
            <p className="mt-2 text-sm text-warm-grey">
              Billed annually at £348
            </p>
            <div className="mt-8">
              <Button href="#" size="lg" className="w-full">
                Try Now
              </Button>
            </div>
            <p className="mt-4 text-sm text-warm-grey">
              30-day money-back guarantee
            </p>
            <p className="mt-6 rounded-lg bg-sage/10 px-4 py-3 text-sm font-medium text-sage">
              94% of people report feeling better or much better after using
              Grief Works
            </p>
          </div>
        </div>
      </section>

      {/* 30-Day Guarantee Steps */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            Try Risk-free with 30-Day Money-Back Guarantee
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {guaranteeSteps.map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage text-lg font-bold text-white">
                  {s.step}
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-dark-text">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-warm-grey">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </div>
      </section>

      {/* Page Footer */}
      <section className="border-t border-warm-grey/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center text-sm text-warm-grey sm:flex-row sm:justify-center sm:gap-8">
          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-dark-text"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="transition-colors hover:text-dark-text"
          >
            Terms of Service
          </Link>
          <p>&copy; 2026 Grief Works</p>
        </div>
      </section>
    </div>
  );
}
