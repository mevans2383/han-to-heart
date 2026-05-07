import Link from "next/link";

export const metadata = {
  title: "Practices | Han to Heart",
  description:
    "Private yoga and breathwork training, Sol Seek community classes, and Boga at Culture Brewing Co.",
};

export default function PracticesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-b from-rose/30 via-cream to-cream">
        <div className="mx-auto w-full max-w-4xl px-6 py-20 text-center md:py-28">
          <p className="eyebrow">My Practices</p>
          <h1 className="mt-6 text-5xl leading-tight text-ink md:text-6xl">
            Ways we can practice together.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            From one-on-one sessions to group classes and seasonal
            experiences — find the space that meets you where you are.
          </p>
        </div>
      </section>

      {/* Practice cards */}
      <section className="section">
        <div className="space-y-12">
          {/* Private */}
          <PracticeCard
            number="01"
            title="Private Yoga & Breathwork Training"
            note="Currently accepting new clients"
            body={
              <>
                <p>
                  One-on-one sessions tailored to your body, your goals, and
                  your schedule. I have experience working with{" "}
                  <span className="font-medium text-ink">
                    NCAA athletes and private clients
                  </span>{" "}
                  — building practices that complement training, support
                  recovery, and bring more presence into competition and
                  daily life.
                </p>
                <p>
                  Whether you want to move better, breathe better, or simply
                  feel more like yourself, we&apos;ll build something
                  intentional together.
                </p>
              </>
            }
            cta={
              <Link href="/contact" className="btn-primary">
                Inquire about a session
              </Link>
            }
          />

          {/* Sol Seek */}
          <PracticeCard
            number="02"
            title="Community Classes at Sol Seek Yoga"
            note="Open to all levels"
            body={
              <>
                <p>
                  Group classes held at Sol Seek Yoga — a chance to drop in,
                  move together, and feel the energy of practicing in
                  community.
                </p>
                <p>
                  Sign up is opening soon. Check back here or reach out for
                  the latest schedule.
                </p>
              </>
            }
            cta={
              <span className="inline-flex items-center justify-center rounded-full border border-ink/30 px-6 py-3 text-sm font-medium uppercase tracking-widest text-ink/60">
                Sign-up link coming soon
              </span>
            }
          />

          {/* Boga */}
          <PracticeCard
            number="03"
            title="Boga at Culture Brewing Co."
            note="Manhattan Beach"
            body={
              <>
                <p>
                  A relaxed, joyful flow at Culture Brewing Co. in Manhattan
                  Beach — yoga, good vibes, and a community that knows how
                  to balance discipline with a little fun afterward.
                </p>
                <p>
                  Spots fill up quickly, so reserve yours through the link
                  below.
                </p>
              </>
            }
            cta={
              <a
                href="https://www.culturebrewingco.com/ticketed-events/p/boga-july-27th-2kd7y-lb6p3"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Reserve your spot
              </a>
            }
          />
        </div>
      </section>

      {/* Soft CTA */}
      <section className="bg-sand/40">
        <div className="section text-center">
          <h2 className="text-3xl leading-tight text-ink md:text-4xl">
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Send me a note and I&apos;ll help you figure out which practice
            fits your goals best.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="btn-primary">
              Reach out
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function PracticeCard({ number, title, note, body, cta }) {
  return (
    <article className="rounded-3xl bg-cream p-8 shadow-sm ring-1 ring-sand/60 md:p-12">
      <div className="grid gap-8 md:grid-cols-[auto,1fr] md:gap-12">
        <div>
          <p className="font-serif text-5xl text-coral md:text-6xl">{number}</p>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h2 className="text-3xl text-ink md:text-4xl">{title}</h2>
            <span className="inline-flex items-center rounded-full bg-peach/30 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-coral">
              {note}
            </span>
          </div>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {body}
          </div>
          <div className="mt-8">{cta}</div>
        </div>
      </div>
    </article>
  );
}
