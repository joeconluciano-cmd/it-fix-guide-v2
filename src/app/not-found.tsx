import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell lang="en">
      <div className="mx-auto max-w-xl px-4 pt-24 text-center">
        <p className="text-sm font-semibold tracking-wider text-gold uppercase">404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">That guide doesn&apos;t exist.</h1>
        <p className="mt-4 text-muted">It may have been renamed. Search all guides instead.</p>
        <p className="mt-1 text-muted" lang="tl">
          Wala ang page na ito. Hanapin na lang sa lahat ng guide.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/#guides" className="rounded-full bg-primary px-6 py-3 font-medium text-on-primary">
            Browse all guides
          </Link>
          <Link href="/tl#guides" lang="tl" className="glass rounded-full px-6 py-3 font-medium">
            Tingnan sa Tagalog
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
