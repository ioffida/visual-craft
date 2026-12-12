import { realpathSync } from "node:fs"
import { pathToFileURL } from "node:url"
import { serveStdio } from "@modelcontextprotocol/server/stdio"
import * as z from "zod/v4"
import { findById, findByRole, loadCatalog, publicRecord } from "./catalog.js"
import { createServer } from "./index.js"
import { planStyle } from "./plan.js"

const readOnly = {
  readOnlyHint: true,
  destructiveHint: false,
  openWorldHint: false,
}

const tabRequest = /вкладк|зим|лет|\btabs?\b|\bwinter\b|\bsummer\b/i

export function createMoreToolsServer() {
  const server = createServer()

  server.registerTool(
    "list-page",
    {
      title: "Собрать страницу",
      description:
        "Собрать страницу. Returns the section order for this request and one catalog id per section. Does not invent a section that has no catalog id. Does not write files.",
      inputSchema: z.object({
        request: z.string().describe("The user's words, in Russian or English."),
        project_root: z.string().optional(),
      }),
      annotations: readOnly,
    },
    async ({ request, project_root }) => reply(await listPage(request, project_root)),
  )

  server.registerTool(
    "pick-background",
    {
      title: "Выбрать фон",
      description: "Выбрать фон. Returns one free background record from the catalog. Does not write files.",
      inputSchema: z.object({
        request: z.string().optional(),
      }),
      annotations: readOnly,
    },
    async () => reply(await pickBackground()),
  )

  server.registerTool(
    "pick-headline",
    {
      title: "Выбрать заголовок",
      description: "Выбрать заголовок. Returns one text-motion record from the catalog. Does not write files.",
      inputSchema: z.object({
        request: z.string().optional(),
      }),
      annotations: readOnly,
    },
    async () => reply(await pickHeadline()),
  )

  server.registerTool(
    "pick-click",
    {
      title: "Выбрать клик",
      description:
        "Выбрать клик. Returns a button record. For winter and summer tabs, also returns a short procedure: two buttons and a content swap. Does not name a tab library that is not in the catalog. Does not write files.",
      inputSchema: z.object({
        request: z.string().describe("The click the user asked for."),
      }),
      annotations: readOnly,
    },
    async ({ request }) => reply(await pickClick(request)),
  )

  server.registerTool(
    "pick-icon",
    {
      title: "Выбрать иконку",
      description: "Выбрать иконку. Returns the Lucide catalog record. Does not write files.",
      inputSchema: z.object({
        request: z.string().optional(),
      }),
      annotations: readOnly,
    },
    async () => reply(await pickIcon()),
  )

  return server
}

export async function listPage(request, projectRoot) {
  const items = await loadCatalog()
  const plan = await planStyle(
    { request, projectRoot, hasTheme: false },
    items,
  )
  const sections = (plan.picks ?? [])
    .filter((pick) => pick.id)
    .map((pick, index) => ({
      order: index + 1,
      id: pick.id,
      role: pick.role,
      install: pick.install,
      limits: pick.limits,
    }))
  return { writesFiles: false, status: plan.status, sections }
}

export async function pickBackground() {
  return oneRole("background")
}

export async function pickHeadline() {
  return oneRole("text")
}

export async function pickClick(request) {
  const items = await loadCatalog()
  const button = findById(items, "button-shadcn")
  const tabs = tabRequest.test(String(request ?? ""))
  return {
    writesFiles: false,
    record: button ? publicRecord(button) : null,
    procedure: tabs
      ? {
          id: null,
          steps: [
            "Use two buttons, one labeled for winter and one for summer.",
            "A click shows that season's content and hides the other season.",
            "The catalog has no tab record. Do not add a tab library.",
          ],
        }
      : null,
  }
}

export async function pickIcon() {
  const items = await loadCatalog()
  const icon = findById(items, "icon-lucide")
  return { writesFiles: false, record: icon ? publicRecord(icon) : null }
}

async function oneRole(role) {
  const items = await loadCatalog()
  const item = findByRole(items, role).find((entry) => entry.tier === "free") ?? null
  return { writesFiles: false, record: item ? publicRecord(item) : null }
}

function reply(value) {
  return {
    content: [{ type: "text", text: JSON.stringify(value, null, 2) }],
    structuredContent: value,
  }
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
  serveStdio(() => createMoreToolsServer())
}
