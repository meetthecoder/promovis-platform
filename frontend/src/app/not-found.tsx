import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[150px]" />
      <p className="relative text-[11px] uppercase tracking-[0.3em] text-white/50">Error 404</p>
      <h1 className="relative mt-6 text-[16vw] font-medium leading-[0.9] tracking-[-0.05em] md:text-[8vw]">
        Lost the <em className="font-serif font-normal italic text-brand-light">plot?</em>
      </h1>
      <p className="relative mt-6 max-w-md text-lg text-white/60">This page doesn&rsquo;t exist, or it has moved.</p>
      <Link
        href="/"
        className="group relative mt-10 flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-medium text-ink transition-colors hover:bg-brand hover:text-white"
      >
        Back to the homepage
        <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>
    </main>
  );
}
