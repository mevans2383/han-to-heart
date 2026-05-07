import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Me | Han to Heart",
  description:
    "From corporate consulting to a yoga teacher training in Bali — the journey that became Han to Heart.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-rose/30 via-cream to-cream">
        <div className="mx-auto w-full max-w-4xl px-6 py-20 text-center md:py-28">
          <p className="eyebrow">About Me</p>
          <h1 className="mt-6 text-5xl leading-tight text-ink md:text-6xl">
            How I found my way here.
          </h1>
        </div>
      </section>

      {/* Body */}
      <section className="section">
        <div className="grid gap-12 md:grid-cols-[1fr,1.4fr] md:gap-16">
          <div>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src="/hannah.jpg"
                alt="Hannah seated in meditation"
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              After years working in the fast-paced world of corporate
              consulting, I achieved many of the things I once thought would
              bring fulfillment: titles, milestones, and professional
              success. But over time, I realized that true happiness is not
              found in promotions or paychecks. It is found in presence,
              spirituality, health, and meaningful connection.
            </p>
            <p>
              That realization led me on a journey inward and eventually
              brought me to Bali, where I completed my yoga teacher training
              surrounded by a culture deeply rooted in mindfulness and
              intentional living. Through yoga, meditation, and
              self-discovery, I found a more grounded and authentic way of
              being, one centered on balance, compassion, and inner peace.
            </p>
            <p>
              Now, my mission is to share that journey with others. I
              created this practice to offer a welcoming space where people
              can slow down, reconnect with themselves, and remember that
              the most meaningful transformation begins within.
            </p>

            <div className="pt-4">
              <Link href="/contact" className="btn-primary">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="bg-sand/40">
        <div className="section text-center">
          <p className="mx-auto max-w-3xl font-serif text-3xl leading-snug text-ink md:text-4xl">
            &ldquo;The most meaningful transformation begins within.&rdquo;
          </p>
        </div>
      </section>
    </>
  );
}
