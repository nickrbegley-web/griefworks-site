import Button from "@/components/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The First Step to Healing — Free Meditation by Julia Samuel MBE",
};

export default function FirstStepToHealing() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="bg-cream px-6 pb-20 pt-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-6 inline-block rounded-full bg-sage/15 px-5 py-1.5 text-sm font-medium text-sage">
            A Free Meditation Practice by Julia Samuel MBE
          </span>

          <h1 className="mb-8 font-heading text-4xl font-bold leading-tight text-dark-text md:text-5xl lg:text-6xl">
            The First Step to Healing
          </h1>

          <div className="mx-auto max-w-2xl space-y-6 text-lg leading-relaxed text-warm-grey md:text-xl">
            <p>
              The pain of grief can feel overwhelming &mdash; it&rsquo;s natural
              to want to turn away from it.
            </p>
            <p>
              But I&rsquo;ve learned that it&rsquo;s actually what we do to
              avoid the pain that causes us most suffering in the long run. When
              grief remains unlistened to, it continues to echo within you.
            </p>
            <p>
              This meditation offers a safe space to gently turn toward your
              pain with compassion, allowing whatever needs to be felt to emerge
              naturally.
            </p>
            <p className="font-medium text-dark-text">
              We&rsquo;ll take this step together. You don&rsquo;t have to do
              this alone.
            </p>
            <p className="text-base italic text-sage">
              Just 10&ndash;15 minutes of calm to help your heart begin to heal.
            </p>
          </div>
        </div>
      </section>

      {/* ===== INSTRUCTIONS ===== */}
      <section className="bg-white px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 font-heading text-2xl font-semibold text-dark-text md:text-3xl">
            Before You Begin
          </h2>
          <p className="text-lg leading-relaxed text-warm-grey">
            Find a quiet space you can sit undisturbed for 10&ndash;15 minutes.
            This practice asks something brave of you, but that courage can open
            your heart to healing.
          </p>
        </div>
      </section>

      {/* ===== AUDIO PLAYER PLACEHOLDER ===== */}
      <section className="bg-cream px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-2xl">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-sage/20 bg-white px-8 py-16 shadow-sm">
            {/* Play icon */}
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-sage text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-7 w-7 translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="mb-1 font-heading text-lg font-semibold text-dark-text">
              The First Step to Healing
            </p>
            <p className="text-sm text-warm-grey">
              Guided meditation &middot; 10&ndash;15 min
            </p>
          </div>
        </div>
      </section>

      {/* ===== ABOUT JULIA ===== */}
      <section className="bg-white px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-2 font-heading text-2xl font-bold text-dark-text md:text-3xl">
            Julia Samuel MBE
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-warm-grey">
            Psychotherapist, author, and speaker with 30 years of experience
            supporting individuals and families through change, loss, and
            trauma. Former Vice President of the British Association for
            Counselling and Psychotherapy (BACP), founder of Child Bereavement
            UK, and best-selling author on resilience and grief.
          </p>
        </div>
      </section>

      {/* ===== TESTIMONIAL ===== */}
      <section className="bg-cream px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <blockquote className="mx-auto max-w-2xl">
            <p className="mb-6 text-lg italic leading-relaxed text-dark-text md:text-xl">
              &ldquo;This meditation was one of the most healing things
              I&rsquo;ve done. It taught me to be with my pain with compassion,
              instead of running from it. I finally felt the grief move through
              me, like water, no longer stuck and stagnant. The relief was
              immense.&rdquo;
            </p>
            <footer className="text-base font-medium text-sage">
              &mdash; Sarah Mackay
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ===== SUPPORT CTA ===== */}
      <section className="bg-white px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 font-heading text-2xl font-bold text-dark-text md:text-3xl">
            If you would like more support, I&rsquo;m here for you
          </h2>

          <div className="mx-auto max-w-2xl space-y-6 text-lg leading-relaxed text-warm-grey">
            <p>
              You&rsquo;ve done something incredibly brave. It takes courage to
              face your grief. I want you to know that you don&rsquo;t have to
              carry this weight alone. I can hold your hand through every step of
              this journey. Research shows our ability to heal is connected to
              the level of support we receive. Yet most of us, nowadays,
              don&rsquo;t have the support we need.
            </p>
            <p>
              That&rsquo;s why I created Grief Works &mdash; to make sure you
              have compassionate, expert support, that you can trust to guide you
              through this painful time. We&rsquo;re here for you.
            </p>
          </div>

          <div className="mt-10">
            <Button href="/get-support" size="lg">
              Try Grief Works Now
            </Button>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-cream px-6 py-8 text-center text-sm text-warm-grey">
        &copy; 2025 Grief Works by Julia Samuel MBE
      </footer>
    </>
  );
}
