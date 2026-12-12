import assert from "node:assert/strict"
import test from "node:test"
import { acceptRegistryItem } from "../../../scripts/import-registries.mjs"

test("the importer keeps a free typescript tailwind component", () => {
  assert.equal(
    acceptRegistryItem(
      {
        name: "Silk-TS-TW",
        type: "registry:component",
        files: [{ path: "registry/silk.tsx" }],
      },
      "react-bits",
    ),
    null,
  )
})

test("the importer drops pro, keys, examples, other flavors, and primitive overwrites", () => {
  assert.equal(
    acceptRegistryItem(
      { name: "hero-pro", type: "registry:ui", files: [{ path: "hero.tsx" }] },
      "magicui",
    ),
    "pro",
  )
  assert.equal(
    acceptRegistryItem(
      {
        name: "accordion",
        type: "registry:ui",
        description: "https://21st.dev/r/accordion?api_key=secret",
        files: [{ path: "accordion.tsx" }],
      },
      "shadcn",
    ),
    "api key",
  )
  assert.equal(
    acceptRegistryItem({ name: "demo", type: "registry:example", files: [{ path: "demo.tsx" }] }, "magicui"),
    "skipped type",
  )
  assert.equal(
    acceptRegistryItem(
      { name: "BlobCursor-JS-TW", type: "registry:component", files: [{ path: "blob.tsx" }] },
      "react-bits",
    ),
    "flavor",
  )
  assert.equal(
    acceptRegistryItem(
      {
        name: "editor",
        type: "registry:ui",
        files: [{ path: "registry/ui/button.tsx" }],
      },
      "kibo",
    ),
    "overwrites primitive",
  )
  assert.equal(
    acceptRegistryItem(
      { name: "startup-template", type: "registry:block", files: [{ path: "block.tsx" }] },
      "aceternity",
    ),
    "paid aceternity",
  )
  assert.equal(
    acceptRegistryItem(
      { name: "agents", type: "registry:component", description: "AI SDK Agents", files: [{ path: "a.tsx" }] },
      "cult-ui",
    ),
    "paid cult",
  )
  assert.equal(
    acceptRegistryItem(
      { name: "image-particles", type: "registry:ui", files: [{ path: "particles.tsx" }] },
      "aceternity",
    ),
    "gated",
  )
})
