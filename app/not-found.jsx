import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 text-5xl text-ink">This page wandered off.</h1>
      <p className="mx-auto mt-6 max-w-md text-lg text-muted">
        Let&apos;s get you back to a calmer corner of the site.
      </p>
      <div className="mt-10">
        <Link href="/" className="btn-primary">
          Return home
        </Link>
      </div>
    </section>
  );
}
