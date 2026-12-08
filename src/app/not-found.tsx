import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 pt-24 text-center">
      <p className="text-sm font-semibold tracking-wider text-gold uppercase">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">That guide doesn&apos;t exist.</h1>
      <p className="mt-4 text-muted">It may have been renamed. Search all guides instead.</p>
      <Link
        href="/#guides"
        className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-medium text-on-primary"
      >
        Browse all guides
      </Link>
    </div>
  );
}
