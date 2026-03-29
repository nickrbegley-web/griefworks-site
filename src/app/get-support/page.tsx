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
      <section className="px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-heading text-3xl font-semibold leading-tight text-dark-text sm:text-4xl lg:text-5xl">
            We&apos;re here for you. You don&apos;t need to go through this
            alone.
          </h1>
          <div className="mt-8 flex flex-col items-center gap-4">
            <Button href="#pricing" size="lg">
              Try Now
            </Button>
            <p className="text-sm text-warm-grey">
              30-day money-back guarantee
            </p>
          </div>
        </div>
      </section>

      {/* About Julia */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            Julia Samuel MBE, has experience you can trust
          </h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-4">
            {aboutCredentials.map((item) => (
              <li
                key={item}
                className="rounded-full border border-sage/30 bg-sage/5 px-5 py-2 text-sm font-medium text-sage"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Support Types */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            Two paths to support your healing
          </h2>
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

      {/* Value Comparison Table */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            Everything you need for healing in one place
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
            Our 30-Day Money-Back Guarantee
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
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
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
          <p>&copy; 2025 Grief Works</p>
        </div>
      </section>
    </div>
  );
}
