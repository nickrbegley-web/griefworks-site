import Button from "@/components/Button";

export const metadata = {
  title: "Free Live Sessions | Grief Works",
  description:
    "Join free live grief support sessions featuring Julia Samuel MBE, renowned grief psychotherapist.",
};

const communitySessions = [
  {
    title: "How Do I Cope When Grief Feels Overwhelming? A Path Through Grief",
    date: "Wednesday, March 18, 2026",
    time: "6:00 PM GMT | 2:00 PM ET",
    day: "18",
    month: "MAR",
  },
];

const memberSessions = [
  {
    title: "Why It's Okay to Feel Angry (And What to Do With It)",
    date: "Monday, March 23, 2026",
    time: "6:00 PM BST | 2:00 PM ET",
    day: "23",
    month: "MAR",
  },
  {
    title: "Live Q&A with Julia Samuel MBE",
    date: "Monday, March 30, 2026",
    time: "6:00 PM BST | 1:00 PM ET",
    day: "30",
    month: "MAR",
  },
  {
    title: "Finding Rest When Sleep Won't Come",
    date: "Tuesday, April 7, 2026",
    time: "6:00 PM BST | 1:00 PM ET",
    day: "7",
    month: "APR",
  },
  {
    title: "When Grief Comes With Guilt",
    date: "Monday, April 13, 2026",
    time: "6:00 PM BST | 1:00 PM ET",
    day: "13",
    month: "APR",
  },
  {
    title: "When the Second Year Feels Harder Than the First",
    date: "Monday, April 20, 2026",
    time: "6:00 PM BST | 1:00 PM ET",
    day: "20",
    month: "APR",
  },
  {
    title: "How to Ride the Waves of Emotion When They Hit",
    date: "Monday, April 27, 2026",
    time: "6:00 PM BST | 1:00 PM ET",
    day: "27",
    month: "APR",
  },
];

export default function FreeLiveSessionsPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-sage">
                Live Grief Support
              </p>
              <h1 className="mt-3 font-heading text-3xl font-semibold leading-tight text-dark-text sm:text-4xl lg:text-5xl">
                Join Grief Works Community
              </h1>
              <p className="mt-4 text-sm font-medium text-dark-text">
                Featuring Julia Samuel MBE, renowned grief psychotherapist &amp;
                former BACP Vice President
              </p>
              <p className="mt-4 leading-relaxed text-warm-grey">
                Grief can be isolating and overwhelming, but you don&apos;t have
                to go through it alone.
              </p>
              <p className="mt-3 leading-relaxed text-warm-grey">
                Join us as we explore to navigate our unique journeys with
                grief, supporting one another as we move toward hope and healing
                together.
              </p>
              <div className="mt-8">
                <Button href="#sessions" size="lg">
                  Register now
                </Button>
              </div>
            </div>
            {/* Hero image placeholder */}
            <div className="flex aspect-video items-center justify-center rounded-2xl bg-warm-grey/10">
              <span className="text-sm text-warm-grey">
                Session image
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Sessions */}
      <section
        id="sessions"
        className="bg-white px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-heading text-2xl font-semibold text-dark-text sm:text-3xl">
            Upcoming Live Grief Support Sessions
          </h2>
          <p className="mt-4 text-center text-warm-grey">
            Whether you&apos;re grieving, supporting a loved one, or simply
            seeking to learn more, everyone is welcome — no matter where you
            are in your journey or who you&apos;ve lost. We are stronger
            together.
          </p>

          <div className="mt-16 grid gap-16 md:grid-cols-2">
            {/* Free Community Sessions */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-dark-text">
                Free Community Live Sessions
              </h3>
              <p className="mt-2 text-sm text-warm-grey">
                Gain expert insights and practical strategies to navigate your
                grief, guided by wisdom from Julia&apos;s 30+ years of
                experience supporting the bereaved.
              </p>
              <div className="mt-8 space-y-6">
                {communitySessions.map((session) => (
                  <div
                    key={session.title}
                    className="flex gap-4"
                  >
                    <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-sage text-white">
                      <span className="text-2xl font-bold leading-none">
                        {session.day}
                      </span>
                      <span className="text-xs font-semibold uppercase">
                        {session.month}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sage">
                        {session.title}
                      </h4>
                      <p className="mt-1 text-sm text-warm-grey">
                        {session.date}
                      </p>
                      <p className="text-sm text-warm-grey">{session.time}</p>
                      <Button href="#" size="sm" className="mt-3">
                        Sign up for free now
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Members' Meet-Up Sessions */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-dark-text">
                Members&apos; Meet-Up Sessions
              </h3>
              <p className="mt-2 text-sm text-warm-grey">
                Gain unique insights and coping strategies from Julia and
                connect with others in our supportive community through intimate
                weekly meetups.
              </p>
              <div className="mt-8 space-y-6">
                {memberSessions.map((session) => (
                  <div
                    key={session.title}
                    className="flex gap-4"
                  >
                    <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-accent-gold/20 text-dark-text">
                      <span className="text-2xl font-bold leading-none">
                        {session.day}
                      </span>
                      <span className="text-xs font-semibold uppercase">
                        {session.month}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sage">
                        {session.title}
                      </h4>
                      <p className="mt-1 text-sm text-warm-grey">
                        {session.date}
                      </p>
                      <p className="text-sm text-warm-grey">{session.time}</p>
                      <Button
                        href="#"
                        size="sm"
                        className="mt-3"
                      >
                        Register in the app
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Grief Works App */}
      <section className="bg-dark-text px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cream/60">
                About Grief Works App
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
                Grief Works is a therapeutic approach that provides guidance
                through grief with various tools and direct access to
                therapists.
              </h2>
              <div className="mt-8">
                <Button href="/get-support" size="md">
                  Learn More
                </Button>
              </div>
            </div>
            {/* App mockup placeholder */}
            <div className="flex aspect-square items-center justify-center rounded-2xl bg-white/10">
              <span className="text-sm text-cream/50">
                App screenshots
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
