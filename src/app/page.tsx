import Link from "next/link";
import Button from "@/components/Button";
import TestimonialCard from "@/components/TestimonialCard";

export default function Home() {
  return (
    <>
      {/* ===== 1. HERO SECTION ===== */}
      <section className="bg-cream px-6 pb-20 pt-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge */}
          <span className="mb-6 inline-block rounded-full bg-accent-gold/15 px-5 py-1.5 text-sm font-medium text-accent-gold">
            Incredible Support: 3,000+ Reviews
          </span>

          <h1 className="mx-auto mb-6 max-w-3xl font-heading text-4xl font-bold leading-tight text-dark-text md:text-5xl lg:text-6xl">
            I&rsquo;m here to support you. You don&rsquo;t need to go through
            this alone.
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-warm-grey md:text-xl">
            Grief can feel unbearable. But with the right support, you can heal.
          </p>

          {/* Trust badges */}
          <div className="mx-auto mb-10 grid max-w-3xl gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-sage/20 bg-white px-5 py-4 text-sm text-dark-text shadow-sm">
              Expert guidance from world-leading grief therapist
            </div>
            <div className="rounded-xl border border-sage/20 bg-white px-5 py-4 text-sm text-dark-text shadow-sm">
              Endorsed by UK&rsquo;s leading bereavement charity
            </div>
            <div className="rounded-xl border border-sage/20 bg-white px-5 py-4 text-sm text-dark-text shadow-sm">
              94% of the time people report feeling better after using Grief
              Works
            </div>
          </div>

          {/* CTAs */}
          <div className="mb-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href="/get-support" size="lg">
              Get support now
            </Button>
            <Button href="/first-step-to-healing" variant="outline" size="lg">
              Get Julia&rsquo;s Free First Step to Healing Meditation
            </Button>
          </div>

          {/* Quote */}
          <blockquote className="mx-auto max-w-xl border-l-4 border-accent-gold pl-6 text-left italic leading-relaxed text-warm-grey">
            &ldquo;Julia Samuel is a sort of human oxytocin, an antidote to
            despair.&rdquo;
          </blockquote>

          {/* Media logos */}
          <div className="mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-warm-grey/60">
              As seen in
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm font-semibold text-warm-grey/50">
              <span>BBC</span>
              <span>The Times</span>
              <span>The Telegraph</span>
              <span>ITV</span>
              <span>independent</span>
              <span>Time</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. SUPPORT YOU CAN TRUST ===== */}
      <section className="bg-white px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <h2 className="mb-4 font-heading text-3xl font-bold text-dark-text md:text-4xl">
              Support you can trust
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-warm-grey">
              Grief Works is created by a World Leading Grief Psychotherapist
              and a Digital Mental Health Expert
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {/* Julia Samuel */}
            <article className="rounded-2xl border border-warm-grey/15 bg-cream p-8 shadow-sm">
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sage/20 text-2xl font-bold text-sage">
                  JS
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-dark-text">
                    Julia Samuel MBE
                  </h3>
                  <p className="text-sm text-warm-grey">
                    World Leading Grief Psychotherapist
                  </p>
                </div>
              </div>
              <p className="mb-6 leading-relaxed text-warm-grey">
                World leading grief psychotherapist that has supported thousands
                through grief around the world.
              </p>
              <ul className="space-y-2 text-sm text-dark-text">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  35+ years experience
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Former VP of BACP
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Awarded MBE for services to bereaved families
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Bestselling author of three books
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Trusted by Royal Family as Godmother to Prince George
                </li>
              </ul>
            </article>

            {/* Nick Begley */}
            <article className="rounded-2xl border border-warm-grey/15 bg-cream p-8 shadow-sm">
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sage/20 text-2xl font-bold text-sage">
                  NB
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-dark-text">
                    Nick Begley
                  </h3>
                  <p className="text-sm text-warm-grey">
                    Digital Mental Health Expert
                  </p>
                </div>
              </div>
              <p className="mb-6 leading-relaxed text-warm-grey">
                Specialist in mental health solutions and has created digital
                solutions that have helped millions.
              </p>
              <ul className="space-y-2 text-sm text-dark-text">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Former Head of Research at Headspace
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Qualifications in Neuroscience / Mindfulness / Positive
                  Psychology / Physics
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  3 month silent meditation retreat with UC
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ===== 3. TRUSTED BY ===== */}
      <section className="bg-cream px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-10 font-heading text-2xl font-bold text-dark-text md:text-3xl">
            Trusted by leading UK organisations and charities
          </h2>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { name: "Cruse", description: "UK\u2019s largest bereavement charity" },
              { name: "bacp", description: "UK\u2019s leading authority on counselling" },
              { name: "Civil Service", description: "UK government\u2019s workforce" },
              { name: "Mind", description: "A leading mental health charity" },
            ].map((org) => (
              <div
                key={org.name}
                className="flex flex-col items-center justify-center rounded-xl border border-warm-grey/15 bg-white px-6 py-8 text-center shadow-sm"
              >
                <span className="text-lg font-bold text-dark-text">{org.name}</span>
                <span className="mt-1 text-xs text-warm-grey">{org.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. GRIEF ASSESSMENT CTA ===== */}
      <section className="bg-sage/10 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-6 font-heading text-3xl font-bold text-dark-text md:text-4xl">
                Take a Small First Step Towards Healing
              </h2>
              <p className="mb-4 leading-relaxed text-warm-grey">
                Grief can feel overwhelming, and knowing where to start is often
                the hardest part.
              </p>
              <p className="mb-4 leading-relaxed text-warm-grey">
                That&rsquo;s why we created a simple 3-minute Grief Assessment
                to see where you are in your grief and what support could help
                most.
              </p>
              <p className="mb-8 leading-relaxed text-warm-grey">
                When you finish, you&rsquo;ll receive Julia&rsquo;s guided First
                Step to Healing meditation, which many describe as the moment
                they first felt some relief.
              </p>
              <Button href="/assessment" size="lg">
                Start here
              </Button>
            </div>

            <blockquote className="rounded-2xl border border-sage/20 bg-white p-8 shadow-sm">
              <p className="mb-4 text-lg italic leading-relaxed text-dark-text">
                &ldquo;Julia&rsquo;s First Step to Healing was so therapeutic. I
                felt the grief finally move through me. The relief was
                immense.&rdquo;
              </p>
              <footer className="text-sm font-medium text-sage">
                &mdash; Sarah McKay
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ===== 5. PROGRAMME OVERVIEW ===== */}
      <section className="bg-white px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-14 text-center font-heading text-3xl font-bold text-dark-text md:text-4xl">
            Get the support you need all in one place.
          </h2>

          <div className="mb-12 grid gap-10 md:grid-cols-2">
            {/* Self-Paced Healing */}
            <div className="rounded-2xl border border-warm-grey/15 bg-cream p-8 shadow-sm">
              <h3 className="mb-6 font-heading text-xl font-semibold text-dark-text">
                Self-Paced Healing
              </h3>
              <ul className="space-y-3 text-warm-grey">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Step-by-step guidance (28 sessions)
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Tools for difficult moments
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Daily strength building
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Always accessible (24/7)
                </li>
              </ul>
            </div>

            {/* Human Connection */}
            <div className="rounded-2xl border border-warm-grey/15 bg-cream p-8 shadow-sm">
              <h3 className="mb-6 font-heading text-xl font-semibold text-dark-text">
                Human Connection
              </h3>
              <ul className="space-y-3 text-warm-grey">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Daily sessions
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Direct access to Julia (monthly Q&amp;A)
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Healing Circles (weekly groups)
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-sage">&#10003;</span>
                  Professional grief support (1-to-1 live chat)
                </li>
              </ul>
            </div>
          </div>

          {/* Tags */}
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {["Comprehensive", "Expert-led", "24/7 support"].map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-sage/15 px-4 py-1.5 text-sm font-medium text-sage"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stat */}
          <div className="mb-12 rounded-2xl bg-sage px-8 py-10 text-center text-white">
            <p className="text-2xl font-bold md:text-3xl">
              94% of people report feeling better or much better after using
              Grief Works
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {[
              "Less pain & more acceptance",
              "Soothe difficult emotions",
              "Find hope again",
              "Release guilt",
              "Feel less alone",
            ].map((benefit) => (
              <div
                key={benefit}
                className="rounded-xl border border-sage/20 bg-sage/5 px-4 py-5 text-center text-sm font-medium text-dark-text"
              >
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. COMMUNITY TESTIMONIALS ===== */}
      <section className="bg-cream px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <h2 className="mb-4 font-heading text-3xl font-bold text-dark-text md:text-4xl">
              Join our growing compassionate community
            </h2>
            <p className="text-lg text-warm-grey">
              When you join Grief Works, you&rsquo;re never alone.
            </p>
          </div>

          {/* Featured testimonials */}
          <div className="mb-12 grid gap-8 md:grid-cols-2">
            <blockquote className="rounded-2xl border border-sage/20 bg-white p-8 shadow-sm">
              <p className="mb-6 text-lg italic leading-relaxed text-dark-text">
                &ldquo;Losing my parent was the hardest thing I&rsquo;ve ever
                been through. Grief Works gave me a place to process everything
                I was feeling and helped me find a way forward when I
                didn&rsquo;t think one existed.&rdquo;
              </p>
              <footer className="text-sm font-medium text-sage">
                &mdash; Pat, 56
              </footer>
            </blockquote>

            <blockquote className="rounded-2xl border border-sage/20 bg-white p-8 shadow-sm">
              <p className="mb-6 text-lg italic leading-relaxed text-dark-text">
                &ldquo;After my child&rsquo;s suicide, I didn&rsquo;t know how
                to keep going. Grief Works helped me understand my grief and
                gave me tools to survive the darkest days. I&rsquo;m grateful
                beyond words.&rdquo;
              </p>
              <footer className="text-sm font-medium text-sage">
                &mdash; Daniella, 42
              </footer>
            </blockquote>
          </div>

          {/* Card testimonials */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <TestimonialCard
              title="Lifesaver"
              quote="This app has been a lifesaver during the most difficult period of my life."
              author="Emma"
            />
            <TestimonialCard
              title="Support at whatever stage"
              quote="No matter where you are in your grief journey, this provides meaningful support."
              author="Ben"
            />
            <TestimonialCard
              title="Like a good friend"
              quote="Using Grief Works feels like having a compassionate, knowledgeable friend by your side."
              author="Pete"
            />
            <TestimonialCard
              title="Great app"
              quote="Beautifully designed and genuinely helpful. An incredible resource for anyone who is grieving."
              author="Harry"
            />
            <TestimonialCard
              title="Unravels the complexities"
              quote="It helps unravel the complexities of grief and makes sense of what you're going through."
              author="Hanna"
            />
            <TestimonialCard
              title="Helpful for anyone grieving"
              quote="Whether your loss is recent or from years ago, this programme can help."
              author="Belinda"
            />
          </div>
        </div>
      </section>

      {/* ===== 7. LEADING VOICES ===== */}
      <section className="bg-white px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-14 text-center font-heading text-3xl font-bold text-dark-text md:text-4xl">
            Julia&rsquo;s work is recognised and supported by leading voices
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                quote:
                  "Julia Samuel is one of the most important voices on grief and loss in our time.",
                name: "Esther Perel",
                title: "Psychotherapist and bestselling author",
              },
              {
                quote:
                  "Julia\u2019s wisdom on grief is unparalleled. She makes the unbearable feel bearable.",
                name: "Pandora Sykes",
                title: "Author and journalist",
              },
              {
                quote:
                  "Julia Samuel writes with extraordinary compassion and deep understanding.",
                name: "Bel Mooney",
                title: "Author and columnist",
              },
              {
                quote:
                  "Julia\u2019s insight into the human heart is remarkable and deeply comforting.",
                name: "Helen Fielding",
                title: "Novelist and screenwriter",
              },
              {
                quote:
                  "A rare ability to address the most painful of subjects with warmth and clarity.",
                name: "Christa D\u2019Souza",
                title: "Journalist and author",
              },
              {
                quote:
                  "Julia\u2019s work has changed the way we think about grief and how we support each other.",
                name: "Cathy Rentzenbrink",
                title: "Author and journalist",
              },
              {
                quote:
                  "Julia Samuel\u2019s contribution to how we understand grief is immeasurable.",
                name: "Rosie Boycott",
                title: "Journalist and broadcaster",
              },
              {
                quote:
                  "Julia helps people find the words and the courage to face their grief.",
                name: "Shane Watson",
                title: "Journalist and author",
              },
              {
                quote:
                  "Julia\u2019s approach to grief is compassionate, honest, and deeply human.",
                name: "Adwoa Aboah",
                title: "Model and mental health advocate",
              },
            ].map((voice) => (
              <blockquote
                key={voice.name}
                className="rounded-2xl border border-warm-grey/15 bg-cream p-6 shadow-sm"
              >
                <p className="mb-4 italic leading-relaxed text-dark-text">
                  &ldquo;{voice.quote}&rdquo;
                </p>
                <footer>
                  <p className="text-sm font-semibold text-dark-text">
                    {voice.name}
                  </p>
                  <p className="text-xs text-warm-grey">{voice.title}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 8. NEWSLETTER SECTION ===== */}
      <section className="bg-sage/10 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold text-dark-text md:text-4xl">
            Take your first step towards healing
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-warm-grey">
            Receive Julia&rsquo;s free powerful practice that has helped
            thousands begin their healing journey. Plus, receive gentle weekly
            advice and support.
          </p>
          <form className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              placeholder="Your email address"
              required
              className="flex-1 rounded-lg border border-warm-grey/30 bg-white px-5 py-3 text-dark-text placeholder:text-warm-grey/60 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/30"
            />
            <Button type="submit" size="lg">
              Sign up
            </Button>
          </form>
        </div>
      </section>

      {/* ===== 9. FINAL CTA ===== */}
      <section className="bg-sage px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 font-heading text-3xl font-bold text-white md:text-4xl">
            Start your healing journey
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-white/85">
            Step into your healing journey with trusted support from the leading
            psychotherapist, author, and grief expert
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/get-support"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3.5 text-lg font-medium text-sage transition-colors duration-200 hover:bg-cream"
            >
              Get support now
            </Link>
            <Link
              href="/assessment"
              className="inline-flex items-center justify-center rounded-lg border border-white px-8 py-3.5 text-lg font-medium text-white transition-colors duration-200 hover:bg-white/10"
            >
              Take the assessment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
