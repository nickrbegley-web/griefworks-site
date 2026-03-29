import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Your Account is Set Up | Grief Works",
};

export default function SubscriptionCompletePage() {
  return (
    <main className="min-h-screen bg-[#FFF8F0] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-8">
        <h1 className="font-serif text-3xl md:text-4xl text-[#2D2D2D] font-semibold">
          Your account is set up
        </h1>

        <p className="text-[#6B6B6B] text-lg leading-relaxed">
          You can now access the Grief Works app for 24/7 support.
        </p>

        <p className="text-[#6B6B6B] leading-relaxed">
          Please scan the QR code by turning on your phone&apos;s camera and
          pointing it at the code on the screen. Your phone will detect it.
          Click the link on your phone&apos;s screen and it will bring you to
          the download page on your App Store.
        </p>

        <div className="mx-auto w-48 h-48 bg-[#6B6B6B]/20 rounded-lg flex items-center justify-center">
          <span className="text-[#6B6B6B] text-sm font-medium">QR Code</span>
        </div>

        <p className="text-[#6B6B6B] text-sm leading-relaxed">
          We will also email you a link to download the app later if you need
          it.
        </p>

        <div>
          <Button href="#" size="lg">
            Download the app
          </Button>
        </div>

        <p className="text-[#6B6B6B] text-sm">
          For help, email us at{" "}
          <Link
            href="mailto:feedback@griefworks.com"
            className="text-[#7C9A82] underline hover:text-[#7C9A82]/80 transition-colors"
          >
            feedback@griefworks.com
          </Link>
        </p>
      </div>
    </main>
  );
}
