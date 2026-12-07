import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export const metadata = {
  title: "Blog | Daniel Dzurevych",
  description: "Notes and experiments on systems, inference, and computer engineering.",
}

export default function BlogPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 pb-24 pt-36 sm:pt-44">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-primary">Notes & experiments</p>
      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">Blog</h1>
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">Things I’m building, testing, and learning.</p>
      <div className="mt-14 border-t border-border">
        <Link href="/blog/kv-cache-manifesto" className="group block border-b border-border py-8 sm:py-10">
          <p className="mb-3 font-mono text-xs text-muted-foreground">December 2026 · Inference / Systems</p>
          <div className="flex items-start justify-between gap-5">
            <h2 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary sm:text-3xl">Not all cached tokens are equal</h2>
            <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-primary" />
          </div>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Sparse KV reconstruction on Apple Silicon: keeping expensive cached states, rebuilding the gaps, and measuring the result with llama.cpp.</p>
          <span className="mt-5 inline-block text-sm font-medium text-primary">Read article →</span>
        </Link>
      </div>
    </main>
  )
}
