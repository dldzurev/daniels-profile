import { spawnSync } from "node:child_process"
import { existsSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const sourceRoot = path.resolve(projectRoot, "../../ASCII")
const vite = path.join(sourceRoot, "node_modules/vite/bin/vite.js")
const output = path.join(projectRoot, "public/in-progress")

if (!existsSync(sourceRoot)) {
  if (existsSync(path.join(output, "index.html"))) {
    console.info("Using the checked-in interactive résumé bundle.")
    process.exit(0)
  }
  throw new Error("The ASCII source or public/in-progress bundle is required.")
}

const result = spawnSync(
  process.execPath,
  [vite, "build", "--base=/in-progress/", "--outDir", output, "--emptyOutDir"],
  { cwd: sourceRoot, stdio: "inherit" },
)

if (result.error) throw result.error
if (result.status !== 0) process.exit(result.status ?? 1)
