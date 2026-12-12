import { readFile } from "node:fs/promises"
import { resolve } from "node:path"
import { parse } from "yaml"

const catalogPath = resolve("skills/visual-craft/catalog.yaml")
const required = ["id", "role", "lane", "source", "tier", "license", "install", "when", "limits"]
const lanes = new Set(["style", "structure", "motion", "icons", "illustration"])

function isProReference(value) {
  return /magicui-pro(?=$|[\s/@._-])|react-?bits-pro(?=$|[\s/@._-])|@(?:[\w-]+-)?pro\b|(?:^|[\s/@._-])pro(?=$|[\s/@._-])/i.test(
    value,
  )
}

function installKind(install) {
  if (install.startsWith("npx shadcn@latest add ")) return "shadcn"
  if (install.startsWith("npx luxe add ")) return "luxe"
  if (install === "procedure") return "procedure"
  return null
}

function payloadOk(json) {
  if (!json || typeof json.name !== "string" || json.name.length === 0) return false
  if (Array.isArray(json.files) && json.files.length > 0) return true
  if (typeof json.file === "string" && json.file.length > 0) return true
  if (json.file && typeof json.file === "object") return true
  const style =
    json.type === "registry:style" || json.type === "registry:theme"
  return style && (json.css != null || json.cssVars != null)
}

async function registryReasons(url) {
  let last = "fetch failed"
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "visual-craft-catalog" },
        signal: AbortSignal.timeout(20000),
      })
      if (!response.ok) return [`HTTP ${response.status}`]
      let json
      try {
        json = await response.json()
      } catch {
        return ["invalid JSON"]
      }
      if (!payloadOk(json)) return ["payload missing name/files or theme css"]
      return []
    } catch (error) {
      last = error instanceof Error ? error.message : "fetch failed"
    }
  }
  return [last]
}

const catalog = parse(await readFile(catalogPath, "utf8"))
const items = catalog?.items
if (!Array.isArray(items) || items.length === 0) {
  console.error("catalog has no items")
  process.exit(1)
}

let failed = 0
const lines = new Array(items.length)

async function checkItem(item) {
  const missing = required.filter((key) => item[key] == null || item[key] === "")
  const reasons = []
  if (missing.length > 0) reasons.push(`missing ${missing.join(",")}`)
  if (item.tier !== "free") reasons.push("tier is not free")
  if (!lanes.has(item.lane)) reasons.push("lane is not a known lane")
  if (!Array.isArray(item.limits) || item.limits.length === 0) reasons.push("limits empty")

  const kind = installKind(String(item.install ?? ""))
  if (!kind) reasons.push("install is not shadcn, luxe, or procedure")

  const proBlob = `${item.id} ${item.install} ${item.registry ?? ""}`
  if (isProReference(proBlob)) reasons.push("pro reference")

  if (kind === "procedure") {
    if (item.registry) reasons.push("procedure must not set registry")
  } else if (!item.registry) {
    reasons.push("registry required")
  } else {
    reasons.push(...(await registryReasons(item.registry)))
  }

  return { ok: reasons.length === 0, line: `${reasons.length === 0 ? "ok  " : "fail"}  ${item.id ?? "?"}  ${reasons.join("; ")}` }
}

let next = 0
async function worker() {
  while (next < items.length) {
    const index = next
    next += 1
    const result = await checkItem(items[index])
    lines[index] = result.line
    if (!result.ok) failed += 1
  }
}

await Promise.all(Array.from({ length: 12 }, () => worker()))

console.log(lines.join("\n"))
console.log(`\n${items.length - failed} ok, ${failed} fail`)
process.exit(failed === 0 ? 0 : 1)
