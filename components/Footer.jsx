import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-3">
        <div className="md:col-span-1">
          <p className="font-serif text-3xl">Han to Heart</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
            Yoga, breathwork, and mindfulness — with you, for you.
          </p>
        </div>

        <div className="md:col-span-1">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-peach">
            Get in touch
          </p>
          <p className="mt-4 text-sm leading-relaxed text-cream/80">
            Have a question, want to book a session, or just say hello?
          </p>
          <a
            href="mailto:hantoheart@gmail.com"
            className="mt-4 inline-block border-b border-peach pb-1 text-base text-cream transition hover:text-peach"
          >
            hantoheart@gmail.com
          </a>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-cream/40 px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] text-cream transition hover:bg-cream hover:text-ink"
            >
              Send a message
            </Link>
          </div>
        </div>

        <div className="md:col-span-1">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-peach">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li>
              <Link href="/" className="transition hover:text-peach">
                Home
              </Link>
            </li>
            <li>
              <Link href="/practices" className="transition hover:text-peach">
                Practices
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-peach">
                About Me
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-peach">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-cream/50 md:flex-row">
          <p>© {new Date().getFullYear()} Han to Heart. All rights reserved.</p>
          <p>Made with intention.</p>
        </div>
      </div>
    </footer>
  );
}
