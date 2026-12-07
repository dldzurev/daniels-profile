import { readFileSync } from "node:fs"
import path from "node:path"
import Link from "next/link"
import "./article.css"

export const metadata = {
  title: "Not all cached tokens are equal | Daniel Dzurevych",
  description: "Sparse KV reconstruction on Apple Silicon, with measured latency and correctness checks using llama.cpp.",
}

export default function ManifestoPage() {
  const article = readFileSync(path.join(process.cwd(), "content/blog/manifesto-body.html"), "utf8")
  return (
    <main className="pt-28">
      <div className="mx-auto max-w-6xl px-6 pb-6">
        <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">← All posts</Link>
      </div>
      <div className="blog-entry" dangerouslySetInnerHTML={{ __html: article }} />
    </main>
  )
}
