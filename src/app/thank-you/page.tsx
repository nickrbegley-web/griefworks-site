import Button from "@/components/Button";

export const metadata = {
  title: "Thank You | Grief Works",
  description:
    "Welcome to Grief Works. Set up your account and start getting support from the programme.",
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F0] flex items-center justify-center px-6 py-24">
      <div className="max-w-xl w-full text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-[#2D2D2D] leading-tight mb-6">
          Thank you and welcome to Grief Works
        </h1>

        <p className="text-lg text-[#6B6B6B] mb-6">
          We&rsquo;re so glad you decided to join us and the community.
          We&rsquo;re here to support you through this difficult time.
        </p>

        <p className="text-lg text-[#2D2D2D] font-medium mb-8">
          Next Step: please click below to finish setting up your account and
          start getting support from the Grief Works programme.
        </p>

        <Button href="#" size="lg" className="mb-10">
          Set up account
        </Button>

        <p className="text-base text-[#6B6B6B] leading-relaxed">
          We&rsquo;ve also emailed you confirmation of your purchase and any
          links you might need later. If you run into any issues, or just need a
          hand, you can always reach us at{" "}
          <a
            href="mailto:feedback@griefworks.com"
            className="text-[#7C9A82] underline hover:text-[#7C9A82]/80"
          >
            feedback@griefworks.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
