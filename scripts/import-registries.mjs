import { realpathSync } from "node:fs"
import { readFile, writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { parse, stringify } from "yaml"

const catalogPath = resolve("skills/visual-craft/catalog.yaml")

const gatedAceternity = new Set([
  "image-particles",
  "disintegrating-gallery",
  "gravity-trail",
  "hover-image-links",
  "grid-zoom-image",
  "infinite-card-grid",
  "compare-slider",
  "gooey-waitlist",
  "speed-counter",
  "matrix-trail",
  "fluid-notch",
  "paper-plane-send",
  "paper-plane-globe",
  "image-wave",
  "direction-aware-selection",
  "pixel-prompt-button",
  "liquid-carousel",
  "burn-carousel",
  "preview-slider",
])

const skippedTypes = new Set([
  "registry:example",
  "registry:internal",
  "registry:lib",
  "registry:hook",
  "registry:file",
  "registry:page",
  "registry:style",
  "registry:base",
])

const allowedTypes = {
  shadcn: new Set(["registry:block", "registry:ui", "registry:theme"]),
  "react-bits": new Set(["registry:component", "registry:ui", "registry:block"]),
  magicui: new Set(["registry:ui", "registry:component", "registry:block"]),
  aceternity: new Set(["registry:ui", "registry:component"]),
  velora: new Set(["registry:ui", "registry:block", "registry:component"]),
  "cult-ui": new Set(["registry:ui", "registry:component", "registry:block"]),
  kibo: new Set(["registry:ui", "registry:component", "registry:block"]),
  "motion-primitives": new Set(["registry:ui", "registry:component", "registry:block"]),
}

const sources = [
  {
    id: "shadcn",
    license: "mit",
    index: "https://ui.shadcn.com/r/styles/new-york/registry.json",
    itemUrl: (name) => `https://ui.shadcn.com/r/styles/new-york/${name}.json`,
    install: (name) => `npx shadcn@latest add ${name}`,
  },
  {
    id: "react-bits",
    license: "mit-commons-clause",
    index: "https://reactbits.dev/r/registry.json",
    itemUrl: (name) => `https://reactbits.dev/r/${name}.json`,
    install: (name) => `npx shadcn@latest add @react-bits/${name}`,
  },
  {
    id: "magicui",
    license: "mit",
    index: "https://magicui.design/r/registry.json",
    itemUrl: (name) => `https://magicui.design/r/${name}.json`,
    install: (name) => `npx shadcn@latest add @magicui/${name}`,
  },
  {
    id: "aceternity",
    license: "aceternity-end-product",
    index: "https://ui.aceternity.com/registry.json",
    itemUrl: (name) => `https://ui.aceternity.com/registry/${name}.json`,
    install: (name) => `npx shadcn@latest add @aceternity/${name}`,
  },
  {
    id: "velora",
    license: "mit",
    index: "https://velora.colorlib.com/r/registry.json",
    itemUrl: (name) => `https://velora.colorlib.com/r/${name}.json`,
    install: (name) => `npx shadcn@latest add @velora/${name}`,
  },
  {
    id: "cult-ui",
    license: "mit",
    index: "https://www.cult-ui.com/r/registry.json",
    itemUrl: (name) => `https://www.cult-ui.com/r/${name}.json`,
    install: (name) => `npx shadcn@latest add @cult-ui/${name}`,
  },
  {
    id: "kibo",
    license: "mit",
    index: "https://www.kibo-ui.com/r/registry.json",
    itemUrl: (name) => `https://www.kibo-ui.com/r/${name}.json`,
    install: (name) => `npx shadcn@latest add @kibo-ui/${name}`,
  },
  {
    id: "motion-primitives",
    license: "mit",
    index: "https://motion-primitives.com/c/registry.json",
    itemUrl: (name) => `https://motion-primitives.com/c/${name}.json`,
    install: (name) => `npx shadcn@latest add @motion-primitives/${name}`,
  },
]

function isProReference(value) {
  return /magicui-pro(?=$|[\s/@._-])|react-?bits-pro(?=$|[\s/@._-])|@(?:[\w-]+-)?pro\b|(?:^|[\s/@._-])pro(?=$|[\s/@._-])/i.test(
    value,
  )
}

function fileBlob(item) {
  return JSON.stringify(item?.files ?? item?.file ?? "")
}

export function acceptRegistryItem(item, sourceId) {
  const name = String(item?.name ?? "")
  const type = String(item?.type ?? "")
  const text = `${name} ${item?.title ?? ""} ${item?.description ?? ""}`
  const files = fileBlob(item)
  if (!name) return "missing name"
  if (skippedTypes.has(type)) return "skipped type"
  if (isProReference(`${text} ${files}`)) return "pro"
  if (/api_key=|21st\.dev|@21st\b/i.test(`${text} ${files}`)) return "api key"
  if (/comp-\d+/.test(name) || /@coss\/(button|input|select)\b/i.test(`${text} ${files}`)) {
    return "origin primitive"
  }
  if (/ui\/(button|input|select)\b/i.test(files)) return "overwrites primitive"
  if (sourceId === "react-bits" && !name.endsWith("-TS-TW")) return "flavor"
  if (sourceId === "aceternity" && (type === "registry:block" || /\btemplates?\b/i.test(name))) {
    return "paid aceternity"
  }
  if (sourceId === "aceternity" && gatedAceternity.has(name)) return "gated"
  if (sourceId === "cult-ui" && /ai sdk agents|paid cult template/i.test(text)) return "paid cult"
  const allowed = allowedTypes[sourceId]
  if (!allowed || !allowed.has(type)) return "type"
  if (type !== "registry:theme") {
    const list = Array.isArray(item?.files) ? item.files : []
    if (list.length === 0) return "no files"
  }
  return null
}

export function laneForItem(item, sourceId) {
  const name = String(item?.name ?? "").toLowerCase()
  const type = String(item?.type ?? "")
  if (type === "registry:theme" || name.includes("theme")) return "style"
  if (/mockup|iphone|macbook|device-frame|browser-mock|(^|-)globe($|-)/.test(name)) return "illustration"
  if (
    /^text-|text-effect|text-reveal|blur-text|typewriter|highlighter|morphing-text|aurora-text/.test(name) ||
    /background|shader|aurora|particle|spotlight|cursor|shimmer|beam|magnetic|silk|liquid|dot-grid|meteors|sparkles|glare|ripple|lamp|wavy|flicker|tracing|orbit|shooting|grid-pattern/.test(
      name,
    )
  ) {
    return "motion"
  }
  if (sourceId === "react-bits") return "motion"
  return "structure"
}

export function roleForItem(item, lane) {
  const name = String(item?.name ?? "").toLowerCase()
  if (lane === "style" || item?.type === "registry:theme") return "theme"
  if (/login|sign-in|signin|(^|-)auth($|-)/.test(name)) return "auth"
  if (/button/.test(name)) return "button"
  if (/hero/.test(name)) return "hero"
  if (/background|shader|beams|particles|aurora|silk|liquid/.test(name)) return "background"
  if (/^text-|typewriter|highlighter|morphing-text/.test(name)) return "text"
  if (/cursor/.test(name)) return "cursor"
  if (/mockup|iphone|macbook|(^|-)globe($|-)/.test(name)) return "mockup"
  if (/empty/.test(name)) return "empty"
  if (/confetti|success/.test(name)) return "success"
  if (/(^|-)icon(s)?($|-)/.test(name)) return "icon"
  if (/lottie/.test(name)) return "lottie"
  if (/navbar|navigation|(^|-)nav($|-)/.test(name)) return "nav"
  if (/faq/.test(name)) return "faq"
  if (/pricing/.test(name)) return "pricing"
  if (/footer/.test(name)) return "footer"
  if (/calendar|date-picker|datepicker|dropzone|(^|-)form($|-)/.test(name)) return "form"
  if (/kanban|table|chart|timeline/.test(name)) return "data"
  if (/card/.test(name)) return "card"
  return "block"
}

function whenText(item) {
  const title = String(item.title || item.name || "").replace(/\s+/g, " ").trim()
  const description = String(item.description || "").replace(/\s+/g, " ").trim()
  const text = [title, description].filter(Boolean).join(". ")
  return text.slice(0, 280) || String(item.name)
}

function limitsFor(sourceId, lane) {
  const limits = [
    "Free component only. Do not install a Pro item, a paid template, or a registry that needs an API key.",
    "Fit spacing and color to the open style lane. Do not redraw the block.",
  ]
  if (sourceId === "velora") {
    limits.push("If the style lane is closed, keep --brand on the current primary. Do not replace the theme.")
  }
  if (sourceId === "react-bits") {
    limits.push("TypeScript and Tailwind flavor only. Do not resell or redistribute the component.")
  }
  if (sourceId === "aceternity") {
    limits.push("Free component only. Refuse Pro, Block, and Template items.")
  }
  if (lane === "motion") limits.push("One viewport effect unless the request names more motion.")
  return limits
}

function catalogId(sourceId, name) {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  return `${sourceId}-${slug}`
}

async function fetchJson(url) {
  let last = "fetch failed"
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "visual-craft-catalog" },
        signal: AbortSignal.timeout(30000),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return await response.json()
    } catch (error) {
      last = error instanceof Error ? error.message : "fetch failed"
    }
  }
  throw new Error(`${url} ${last}`)
}

export function recordFromRegistryItem(item, source) {
  const lane = laneForItem(item, source.id)
  const role = roleForItem(item, lane)
  return {
    id: catalogId(source.id, item.name),
    role,
    lane,
    source: source.id,
    tier: "free",
    license: source.license,
    install: source.install(item.name),
    registry: source.itemUrl(item.name),
    when: whenText(item),
    limits: limitsFor(source.id, lane),
  }
}

async function main() {
  const catalog = parse(await readFile(catalogPath, "utf8"))
  const items = catalog?.items
  if (!Array.isArray(items)) throw new Error("catalog has no items")
  const urls = new Set(items.map((item) => item.registry).filter(Boolean))
  const ids = new Set(items.map((item) => item.id))
  const rejected = {}
  let added = 0

  for (const source of sources) {
    const index = await fetchJson(source.index)
    const list = Array.isArray(index.items) ? index.items : []
    let sourceAdded = 0
    for (const raw of list) {
      const reason = acceptRegistryItem(raw, source.id)
      if (reason) {
        rejected[reason] = (rejected[reason] ?? 0) + 1
        continue
      }
      const record = recordFromRegistryItem(raw, source)
      if (urls.has(record.registry)) continue
      let id = record.id
      let suffix = 2
      while (ids.has(id)) {
        id = `${record.id}-${suffix}`
        suffix += 1
      }
      record.id = id
      items.push(record)
      urls.add(record.registry)
      ids.add(id)
      added += 1
      sourceAdded += 1
    }
    console.log(`${source.id}: +${sourceAdded} from ${list.length}`)
  }

  for (const item of items) {
    if (item.source !== "react-bits") continue
    const name = String(item.install).split("/").pop()
    const lane = laneForItem({ name, type: "registry:component" }, "react-bits")
    item.lane = lane
    if (lane === "motion" && !item.limits.some((line) => /viewport effect/i.test(line))) {
      item.limits.push("One viewport effect unless the request names more motion.")
    }
  }

  const header = [
    "# Install records only. No component source. Slugs were fetched before this file was written.",
    "# The verifier re-fetches every registry URL. Each record has one lane.",
    "",
  ].join("\n")
  const body = stringify({ items }, { lineWidth: 100 })
  await writeFile(catalogPath, `${header}${body}`)
  console.log(`added ${added}, total ${items.length}`)
  console.log("rejected", rejected)
}

function invokedDirectly() {
  const entry = process.argv[1]
  if (!entry) return false
  try {
    return import.meta.url === pathToFileURL(realpathSync(entry)).href
  } catch {
    return false
  }
}

if (invokedDirectly()) {
  await main()
}
