import assert from "node:assert/strict"
import test from "node:test"
import { capMatches, loadCatalog, MATCH_CAP, searchCatalog, spreadBySource } from "../src/catalog.js"
import { checkLicense } from "../src/license.js"
import { planStyle, registriesFor } from "../src/plan.js"

test("a motion search stays off the style and structure records", async () => {
  const items = await loadCatalog()
  const motion = searchCatalog(items, { lane: "motion" })
  assert.ok(motion.length > MATCH_CAP)
  assert.equal(motion.some((item) => item.role === "theme"), false)
  assert.equal(motion.some((item) => item.id === "data-kanban"), false)
  assert.ok(motion.some((item) => item.id === "background-silk"))
  const capped = capMatches(motion, { lane: "motion" })
  assert.equal(capped.length, MATCH_CAP)
  assert.ok(new Set(capped.map((item) => item.source)).size > 1)
  assert.equal(capMatches(motion, {}).length, motion.length)
})

test("a lane search interleaves sources before the cap", () => {
  const matches = [
    ...Array.from({ length: 20 }, (_, index) => ({ id: `a-${index}`, source: "alpha" })),
    ...Array.from({ length: 20 }, (_, index) => ({ id: `b-${index}`, source: "beta" })),
  ]
  const spread = spreadBySource(matches)
  assert.equal(spread[0].source, "alpha")
  assert.equal(spread[1].source, "beta")
  const capped = capMatches(matches, { lane: "motion" })
  assert.equal(capped.length, 16)
  assert.equal(capped.filter((item) => item.source === "alpha").length, 8)
  assert.equal(capped.filter((item) => item.source === "beta").length, 8)
})

test("structure search finds nav, kanban, and the date field", async () => {
  const items = await loadCatalog()
  const structure = searchCatalog(items, { lane: "structure" })
  assert.ok(structure.some((item) => item.id === "nav-floating"))
  assert.ok(structure.some((item) => item.id === "data-kanban"))
  assert.ok(structure.some((item) => item.id === "form-calendar"))
  assert.equal(structure.some((item) => item.id === "background-silk"), false)
  assert.equal(searchCatalog(items, { role: "nav" })[0].id, "nav-floating")
  assert.equal(searchCatalog(items, { role: "data", query: "kanban" })[0].id, "data-kanban")
})

test("only the animation keeps style closed and does not install a theme", async () => {
  const items = await loadCatalog()
  const plan = await planStyle({ request: "только анимация на кнопку", hasTheme: true }, items)
  assert.equal(plan.lanes.style, "closed")
  assert.equal(plan.lanes.structure, "closed")
  assert.equal(plan.lanes.motion, "open")
  assert.equal(plan.picks.some((pick) => pick.role === "theme"), false)
  assert.deepEqual(plan.registries, registriesFor(plan.lanes))
  assert.ok(plan.registries.includes("@velora"))
  assert.equal(plan.registries.includes("shadcn"), false)
})

test("tabler does not replace the lucide set", async () => {
  const items = await loadCatalog()
  const tabler = items.find((item) => item.id === "icon-tabler")
  assert.match(tabler.limits.join(" "), /iconLibrary/)
  assert.equal(tabler.install, "procedure")
  const plan = await planStyle({ request: "добавь иконки", hasTheme: true }, items)
  assert.ok(plan.picks.some((pick) => pick.id === "icon-lucide"))
  assert.equal(plan.picks.some((pick) => pick.id === "icon-tabler"), false)
  assert.equal(checkLicense("@tabler/icons-react").allowed, true)
  assert.equal(checkLicense("set iconLibrary to tabler").allowed, false)
})

test("paid and foreign systems are refused", () => {
  assert.equal(checkLicense("@magicui-pro/hero-1").allowed, false)
  assert.equal(checkLicense("https://21st.dev/r/shadcn/accordion?api_key=secret").allowed, false)
  assert.equal(checkLicense("npx @mantine/core").allowed, false)
  assert.equal(checkLicense("@mui/material Button").allowed, false)
  assert.equal(checkLicense("install AI SDK Agents").allowed, false)
  assert.equal(checkLicense("https://coss.com/origin/r/comp-485.json").allowed, false)
  assert.equal(checkLicense("@coss/button").allowed, false)
  assert.equal(checkLicense("overwrite an existing button").allowed, false)
  assert.equal(checkLicense("aceternity blocks").allowed, false)
  assert.equal(checkLicense("@velora/light-rays").allowed, true)
  assert.equal(checkLicense("react-bits-profilecard-ts-tw").allowed, true)
  assert.equal(checkLicense("magicui-progressive-blur").allowed, true)
})
