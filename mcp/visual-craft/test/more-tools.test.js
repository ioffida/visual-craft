import assert from "node:assert/strict"
import test from "node:test"
import { listPage, pickBackground, pickClick, pickHeadline, pickIcon } from "../src/more-tools.js"

const landing = "Сделай одностраничный лендинг, как моржи проводят зиму и лето. Много анимаций и много разных блоков."

test("list-page returns one catalog id per section and writes nothing", async () => {
  const page = await listPage(landing)
  assert.equal(page.writesFiles, false)
  assert.ok(page.sections.length > 0)
  assert.ok(page.sections.every((section) => section.id))
  assert.deepEqual(
    page.sections.map((section) => section.order),
    page.sections.map((_, index) => index + 1),
  )
})

test("role picks stay on one free record", async () => {
  const background = await pickBackground()
  const headline = await pickHeadline()
  const icon = await pickIcon()
  assert.equal(background.writesFiles, false)
  assert.equal(background.record.role, "background")
  assert.equal(background.record.tier, "free")
  assert.equal(headline.record.role, "text")
  assert.equal(icon.record.id, "icon-lucide")
})

test("winter and summer tabs do not invent a tab library", async () => {
  const click = await pickClick("кликабельные вкладки зима и лето")
  assert.equal(click.writesFiles, false)
  assert.equal(click.record.id, "button-shadcn")
  assert.equal(click.procedure.id, null)
  assert.match(click.procedure.steps.join(" "), /no tab record/i)
})
