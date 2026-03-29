import Button from "@/components/Button";

export const metadata = {
  title: "Free Sleep Meditation | Grief Works",
  description:
    "A free sleep meditation by Julia Samuel MBE. A safe, steady space to soften around your pain, settle your nervous system, and allow rest to come naturally.",
};

export default function SleepingMeditationPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-sage">
            A Free Sleep Meditation by Julia Samuel MBE
          </p>
          <h1 className="mt-3 font-heading text-3xl font-semibold leading-tight text-dark-text sm:text-4xl lg:text-5xl">
            The First Step to Rest
          </h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-warm-grey">
            <p>
              The nights can feel longest when you&apos;re grieving. Minds
              replay moments, bodies stay alert, and sleep slips further away.
              It&apos;s natural to want to distract yourself or push the
              feelings down.
            </p>
            <p>
              But I&apos;ve learned that what we avoid often keeps us most
              awake. When grief goes unacknowledged, it echoes in the quiet of
              the night.
            </p>
            <p>
              This sleep meditation offers a safe, steady space to soften around
              your pain, settle your nervous system, and allow rest to come
              naturally&mdash;without forcing anything.
            </p>
            <p>
              We&apos;ll take this step together. You don&apos;t have to do
              this alone.
            </p>
            <p className="font-medium text-dark-text">
              Just 10&ndash;15 minutes to calm your body and quiet your mind
              before bed.
            </p>
          </div>
        </div>
      </section>

      {/* Instructions */}
      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-lg leading-relaxed text-warm-grey">
            Find a quiet space you can sit undisturbed for 10&ndash;15 minutes.
            This practice asks something brave of you, but that courage can open
            your heart to healing.
          </p>
        </div>
      </section>

      {/* Audio Placeholder */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center justify-center rounded-2xl border-2 border-dashed border-sage/30 bg-white/60 px-8 py-16">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sage/10">
                <svg
                  className="h-8 w-8 text-sage"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-dark-text">
                Sleep Meditation Audio
              </p>
              <p className="mt-1 text-sm text-warm-grey">
                Audio player coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Julia */}
      <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            Julia Samuel MBE
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-warm-grey">
            Psychotherapist, author, and speaker with 30 years of experience
            supporting individuals and families through change, loss, and
            trauma. Former Vice President of the British Association for
            Counselling and Psychotherapy (BACP), founder of Child Bereavement
            UK, and best-selling author on resilience and grief.
          </p>
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <blockquote>
            <p className="font-heading text-xl italic leading-relaxed text-dark-text sm:text-2xl">
              &ldquo;This meditation helped my mind unclench. I stopped fighting
              sleep&mdash;and it finally found me. The relief was
              immense.&rdquo;
            </p>
            <footer className="mt-6 text-sm font-medium text-warm-grey">
              &mdash; Sarah Mackay
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Support CTA */}
      <section className="bg-sage/10 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            If you would like more support, I&apos;m here for you
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-warm-grey">
            <p>
              You&apos;ve done something incredibly brave by facing this night
              differently. It takes courage to pause, breathe, and meet what
              hurts. I want you to know you don&apos;t have to carry this alone.
              I can be alongside you for each step&mdash;day and night. Research
              shows our ability to heal is closely connected to the support we
              receive. Yet many of us don&apos;t have the steady support we
              need&mdash;especially after dark, when everything feels louder.
            </p>
            <p>
              That&apos;s why I created Grief Works&mdash;to offer
              compassionate, expert guidance you can trust, including tools for
              sleep, grounding, and gentle daily practices. When the night feels
              heavy, we&apos;re here for you.
            </p>
          </div>
          <div className="mt-10">
            <Button href="/get-support" size="lg">
              Try Grief Works Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
