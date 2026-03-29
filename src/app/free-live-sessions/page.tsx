import Link from "next/link";
import Button from "@/components/Button";

export const metadata = {
  title: "Free Live Sessions | Grief Works",
  description:
    "Join free live grief support sessions featuring Julia Samuel MBE, renowned grief psychotherapist.",
};

const communitySessions = [
  { title: "Community Live: Coping with Loss", date: "April 10, 2025 — 7:00 PM GMT" },
  { title: "Community Live: Finding Meaning After Grief", date: "April 24, 2025 — 7:00 PM GMT" },
  { title: "Community Live: Navigating Anniversaries", date: "May 8, 2025 — 7:00 PM GMT" },
];

const memberSessions = [
  { title: "Members' Meet-Up: Open Sharing Circle", date: "April 15, 2025 — 6:30 PM GMT" },
  { title: "Members' Meet-Up: Grief & Relationships", date: "April 29, 2025 — 6:30 PM GMT" },
  { title: "Members' Meet-Up: Self-Care Through Grief", date: "May 13, 2025 — 6:30 PM GMT" },
];

export default function FreeLiveSessionsPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-sage">
            Live Grief Support
          </p>
          <h1 className="mt-3 font-heading text-3xl font-semibold leading-tight text-dark-text sm:text-4xl lg:text-5xl">
            Join Grief Works Community
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-warm-grey">
            Featuring Julia Samuel MBE, renowned grief psychotherapist &amp;
            former BACP Vice President
          </p>
          <p className="mt-4 text-warm-grey">
            Grief can be isolating and overwhelming, but you don&apos;t have to
            go through it alone.
          </p>
          <div className="mt-8">
            <Button href="#sessions" size="lg">
              Register Now
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming Sessions */}
      <section id="sessions" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Free Community Sessions */}
          <div>
            <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
              Free Community Live Sessions
            </h2>
            <p className="mt-2 text-warm-grey">
              Open to everyone — no account required.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {communitySessions.map((session) => (
                <article
                  key={session.title}
                  className="flex flex-col rounded-xl border border-warm-grey/15 bg-cream p-6"
                >
                  <h3 className="font-heading text-lg font-semibold text-dark-text">
                    {session.title}
                  </h3>
                  <p className="mt-2 text-sm text-warm-grey">{session.date}</p>
                  <div className="mt-auto pt-6">
                    <Button href="#" size="sm" className="w-full">
                      Sign up for free now
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Members' Meet-Up Sessions */}
          <div className="mt-16">
            <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
              Members&apos; Meet-Up Sessions
            </h2>
            <p className="mt-2 text-warm-grey">
              Exclusive sessions for Grief Works members.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {memberSessions.map((session) => (
                <article
                  key={session.title}
                  className="flex flex-col rounded-xl border border-sage/20 bg-sage/5 p-6"
                >
                  <h3 className="font-heading text-lg font-semibold text-dark-text">
                    {session.title}
                  </h3>
                  <p className="mt-2 text-sm text-warm-grey">{session.date}</p>
                  <div className="mt-auto pt-6">
                    <Button href="#" size="sm" variant="outline" className="w-full">
                      Register in the app
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Julia */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="grid items-center gap-10 md:grid-cols-2">
            {/* Photo placeholder */}
            <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-warm-grey/10">
              <span className="text-sm text-warm-grey">
                Photo of Julia Samuel
              </span>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
                About Julia Samuel MBE
              </h2>
              <p className="mt-4 leading-relaxed text-warm-grey">
                Julia Samuel MBE is one of the UK&apos;s leading grief
                psychotherapists. With over 35 years of experience, she has
                helped thousands of people navigate loss. A bestselling author
                and the founder of Child Bereavement UK, Julia brings deep
                expertise and genuine compassion to every session.
              </p>
              <p className="mt-4 leading-relaxed text-warm-grey">
                As former Vice President of the British Association for
                Counselling and Psychotherapy (BACP), Julia is recognised for her
                outstanding contribution to the field of bereavement support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Grief Works App */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            About the Grief Works App
          </h2>
          <p className="mt-4 leading-relaxed text-warm-grey">
            Grief Works offers a comprehensive grief support programme designed
            by Julia Samuel MBE. With 28 guided sessions, live community
            support, professional counsellors, and tools for difficult moments,
            it provides everything you need to navigate your grief journey.
          </p>
          <div className="mt-8">
            <Button href="/get-support" variant="outline" size="md">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
