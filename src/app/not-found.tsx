import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,transparent_55%)]"
      />

      <div className="relative z-10 w-full max-w-md rounded-xl border border-zinc-800/90 bg-zinc-900/40 backdrop-blur-sm p-8 text-center shadow-2xl">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-[11px] font-mono text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
          ERR_404 • PAGE_NOT_FOUND
        </div>

        <h1 className="text-6xl font-bold tracking-tight text-zinc-100 font-[family-name:var(--font-space-grotesk)] mb-3">
          404
        </h1>

        <p className="text-sm text-zinc-300 font-[family-name:var(--font-space-grotesk)] font-medium mb-1.5">
          This route isn&apos;t in the stash.
        </p>
        <p className="text-xs font-mono text-zinc-500 leading-relaxed mb-7">
          The page you&apos;re looking for may have moved or doesn&apos;t exist.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-100 px-4 py-2 text-xs font-mono font-semibold text-zinc-950 transition-all hover:bg-white active:scale-95"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to UI Stash
          <Compass className="h-3.5 w-3.5 opacity-60" />
        </Link>
      </div>
    </div>
  );
}
