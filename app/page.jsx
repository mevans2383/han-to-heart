import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose/40 via-cream to-cream">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="eyebrow">Yoga · Breathwork · Mindfulness</p>
            <h1 className="mt-6 text-5xl leading-tight text-ink md:text-6xl">
              A practice that brings you back to yourself.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              I&apos;m Hannah — a yoga and breathwork teacher who specializes
              in working with athletes, though my space is open to anyone
              ready to slow down, breathe deeper, and reconnect with the
              quiet strength already inside them.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/practices" className="btn-primary">
                Explore my practices
              </Link>
              <Link href="/contact" className="btn-secondary">
                Work with me
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[2rem] shadow-2xl">
              <Image
                src="/hannah.jpg"
                alt="Hannah seated in meditation"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-32 w-32 rounded-full bg-coral/20 blur-2xl md:block" />
            <div className="absolute -top-6 -right-6 hidden h-40 w-40 rounded-full bg-peach/30 blur-3xl md:block" />
          </div>
        </div>
      </section>

      {/* Intro / philosophy */}
      <section className="section">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">My Approach</p>
          <h2 className="mt-6 text-4xl leading-tight text-ink md:text-5xl">
            Movement, breath, and presence — built for the body you live in.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-muted">
            Athletes train hard. I&apos;ve seen firsthand how the same drive
            that fuels performance can also create tension, restlessness, and
            burnout. My practice meets you where you are — using intentional
            movement, breathwork, and meditation to restore the parts of you
            that don&apos;t get attention in the weight room.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Whether you&apos;re a competitive athlete, weekend warrior, or
            simply someone craving more stillness in your day, you belong on
            the mat with me.
          </p>
        </div>
      </section>

      {/* Three pillars */}
      <section className="bg-sand/40">
        <div className="section">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What I Teach</p>
            <h2 className="mt-6 text-4xl leading-tight text-ink md:text-5xl">
              Three pillars, one practice.
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <Pillar
              title="Yoga"
              body="Mindful, athlete-informed sequencing that builds mobility, recovery, and body awareness — without losing the strength you've worked for."
            />
            <Pillar
              title="Breathwork"
              body="Practical breathing techniques to down-regulate stress, sharpen focus before competition, and recover faster after hard efforts."
            />
            <Pillar
              title="Mindfulness"
              body="Simple meditation and presence practices that travel with you off the mat — into training, into work, into the rest of your life."
            />
          </div>
        </div>
      </section>

      {/* Who I work with */}
      <section className="section">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Who I Work With</p>
            <h2 className="mt-6 text-4xl leading-tight text-ink md:text-5xl">
              Built with athletes in mind. Open to everyone.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              I&apos;ve worked with NCAA athletes and private clients who
              wanted a smarter, more holistic complement to their training.
              Athletes love my practice because I understand the demands on
              their bodies and the mental load that comes with competing.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              But this space isn&apos;t only for athletes. If you&apos;ve
              ever felt overwhelmed, disconnected, or just tired of running
              on empty, you&apos;re in the right place too.
            </p>
            <div className="mt-10">
              <Link href="/practices" className="btn-primary">
                See how we can practice together
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-peach/30 via-rose/30 to-cream p-10 md:p-14">
            <p className="font-serif text-3xl leading-snug text-ink md:text-4xl">
              &ldquo;The most meaningful transformation begins within.&rdquo;
            </p>
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.25em] text-coral">
              — Hannah
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-cream">
        <div className="section text-center">
          <h2 className="text-4xl leading-tight md:text-5xl">
            Ready to begin?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
            Reach out about a private session, drop into a community class,
            or come breathe with me at one of my upcoming events.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-coral px-6 py-3 text-sm font-medium uppercase tracking-widest text-white transition hover:bg-peach"
            >
              Get in touch
            </Link>
            <Link
              href="/practices"
              className="inline-flex items-center justify-center rounded-full border border-cream/50 px-6 py-3 text-sm font-medium uppercase tracking-widest text-cream transition hover:bg-cream hover:text-ink"
            >
              See my practices
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Pillar({ title, body }) {
  return (
    <div className="rounded-3xl bg-cream p-8 shadow-sm ring-1 ring-sand/60">
      <h3 className="text-2xl text-ink">{title}</h3>
      <p className="mt-4 leading-relaxed text-muted">{body}</p>
    </div>
  );
}
