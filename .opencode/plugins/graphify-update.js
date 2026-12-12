// .opencode/plugins/graphify-update.js
// Keeps the graphify knowledge graph current automatically.
// On session execution end (succeeded/failed/interrupted), runs `graphify update .`
// (AST-only, no LLM/API cost) if any project file changed since the graph was
// last built — a stateless mtime check instead of a dirty flag, because V2's
// filesystem.changed only fires for files registered through the watch-file API,
// not for ordinary tool or shell edits (verified against the v2.4.2 event schema),
// and session.idle never fires in this build (verified empirically).
// Plain object default export: a local .opencode/plugins/*.js file cannot
// resolve "@opencode/plugin", so Plugin.define is not an option here.
// Safe by design: does nothing if no graph exists yet, never throws, never loops.
import { existsSync } from "node:fs"
import { join } from "node:path"
import { spawn } from "node:child_process"

const changedSinceGraph = (root) =>
  new Promise((resolve) => {
    const find = spawn(
      "find",
      [".", "-path", "./graphify-out", "-prune", "-o", "-path", "./.git", "-prune", "-o", "-newer", "graphify-out/graph.json", "-print", "-quit"],
      { cwd: root },
    )
    let out = ""
    find.stdout.on("data", (d) => (out += d))
    find.on("exit", (code) => resolve(code === 0 && out.trim() !== ""))
    find.on("error", () => resolve(false))
  })

export default {
  id: "graphify-update",
  async setup(ctx) {
    const root = ctx.location?.directory
    if (!root) return
    const graph = join(root, "graphify-out", "graph.json")
    let running = false

    const update = async () => {
      if (running || !existsSync(graph)) return
      if (!(await changedSinceGraph(root))) return
      running = true
      const child = spawn("graphify", ["update", "."], { cwd: root, stdio: "ignore" })
      child.on("exit", (code) => {
        console.log(`[graphify-update] graphify update exit ${code}`)
        running = false
      })
      child.on("error", (err) => {
        console.log(`[graphify-update] graphify update failed: ${err.message}`)
        running = false
      })
    }

    const controller = new AbortController()
    void (async () => {
      for await (const event of ctx.event.subscribe({ signal: controller.signal })) {
        // session.idle never fires in v2.4.2 (verified); execution.* is the end-of-turn signal
        if (/^session\.execution\.(succeeded|failed|interrupted)$/.test(event.type)) await update()
      }
    })()
    return () => controller.abort()
  },
}
