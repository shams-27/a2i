// .opencode/plugins/graphify-update.js
// Keeps the graphify knowledge graph current automatically.
// - Marks the graph "dirty" whenever OpenCode edits a file (outside graphify-out/).
// - When the agent finishes responding (session.idle), runs `graphify update .`
//   (AST-only, no LLM/API cost) once, then clears the flag.
// Safe by design: does nothing if no graph exists yet, never throws, never loops.
import { existsSync } from "fs"
import { join } from "path"

export const GraphifyAutoUpdate = async ({ client, $, directory, worktree }) => {
  const root = worktree || directory
  let dirty = false
  let running = false

  const log = (level, message) =>
    client.app.log({ body: { service: "graphify-auto-update", level, message } }).catch(() => {})

  const graphExists = () => existsSync(join(root, "graphify-out", "graph.json"))

  const update = async () => {
    if (running || !dirty || !graphExists()) return
    running = true
    dirty = false
    try {
      const res = await $`graphify update .`.cwd(root).nothrow().quiet()
      if (res.exitCode === 0) await log("info", "graph updated")
      else await log("warn", `graphify update exited with code ${res.exitCode}`)
    } catch (err) {
      await log("warn", `graphify update failed: ${err?.message ?? err}`)
    } finally {
      running = false
    }
  }

  return {
    event: async ({ event }) => {
      if (event.type === "file.edited") {
        const file = String(event.properties?.file ?? "")
        // ignore graph output itself to avoid update loops
        if (!file.includes("graphify-out")) dirty = true
      }
      if (event.type === "session.idle") {
        await update()
      }
    },
  }
}
