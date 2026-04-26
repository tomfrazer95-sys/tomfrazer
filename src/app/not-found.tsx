import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-inner py-32 text-center md:py-40">
      <h1 className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">
        Page not found
      </h1>
      <p className="mt-3 text-fg-subtle">
        The page you requested does not exist.
      </p>
      <Link
        href="/"
        className="mt-10 inline-block text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
      >
        Return home
      </Link>
    </div>
  );
}
