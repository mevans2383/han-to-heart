import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Han to Heart",
  description:
    "Send Hannah a message about private yoga sessions, breathwork, or community classes.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-rose/30 via-cream to-cream">
        <div className="mx-auto w-full max-w-4xl px-6 py-20 text-center md:py-28">
          <p className="eyebrow">Contact Me</p>
          <h1 className="mt-6 text-5xl leading-tight text-ink md:text-6xl">
            Let&apos;s connect.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Have a question, want to book a private session, or curious
            about an upcoming class? Send me a note below — I read every
            message personally.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="section">
        <div className="grid gap-12 md:grid-cols-[1fr,1.5fr] md:gap-16">
          <div>
            <h2 className="text-3xl text-ink md:text-4xl">Say hello</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              The fastest way to reach me is through this form. If you
              prefer email, you&apos;re always welcome to write directly.
            </p>

            <div className="mt-8 space-y-4 text-base text-muted">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-coral">
                  Email
                </p>
                <a
                  href="mailto:hantoheart@gmail.com"
                  className="mt-1 inline-block border-b border-coral/40 pb-0.5 text-ink transition hover:text-coral"
                >
                  hantoheart@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-coral">
                  Based in
                </p>
                <p className="mt-1 text-ink">Manhattan Beach, CA</p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
