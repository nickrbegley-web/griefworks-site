export const metadata = {
  title: "Privacy Policy | Grief Works",
  description: "Privacy policy for Grief Works.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-cream px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-heading text-3xl font-semibold text-dark-text sm:text-4xl">
          Privacy Policy
        </h1>
        <div className="mt-8 rounded-2xl border border-warm-grey/15 bg-white p-8">
          <p className="leading-relaxed text-warm-grey">
            Our privacy policy will be published here shortly. If you have any
            questions in the meantime, please contact us at{" "}
            <a
              href="mailto:feedback@griefworkscourse.com"
              className="font-medium text-sage underline transition-colors hover:text-sage/80"
            >
              feedback@griefworkscourse.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
