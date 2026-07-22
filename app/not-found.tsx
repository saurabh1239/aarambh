import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-ivory py-20">
      <div className="container-px text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl font-semibold text-ink">Page not found</h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">
          The page may have moved, or the property listing is no longer active.
        </p>
        <Link
          href="/properties"
          className="focus-ring mt-8 inline-flex rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          Browse Properties
        </Link>
      </div>
    </section>
  );
}
