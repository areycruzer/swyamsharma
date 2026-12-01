import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[56vh] w-full max-w-3xl flex-col justify-center px-6 py-20">
      <p className="mb-4 font-mono text-sm font-medium text-muted-foreground">404</p>
      <h1 className="m-0 text-5xl font-semibold leading-none tracking-[-.06em] sm:text-7xl">Page not found.</h1>
      <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
        This address doesn’t lead to a page in my portfolio.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium">
        <Link href="/" className="inline-flex min-h-10 items-center gap-2 border-b border-current">
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </Link>
        <Link href="/projects" className="inline-flex min-h-10 items-center gap-2 border-b border-current">
          Browse projects <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
