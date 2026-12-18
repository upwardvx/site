// The current demo pages and brand files live in ../public and keep working
// at their old URLs until the examples are rebuilt here.
import { cpSync, existsSync } from "node:fs"
import { join } from "node:path"

const from = new URL("../../public/", import.meta.url).pathname
const to = new URL("../dist/", import.meta.url).pathname
for (const name of ["plumbing", "accounting", "agencies", "brand", "favicon.ico", "robots.txt"]) {
  const src = join(from, name)
  if (existsSync(src)) cpSync(src, join(to, name), { recursive: true })
}
console.log("copied legacy pages into dist")
