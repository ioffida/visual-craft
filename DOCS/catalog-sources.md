# Catalog sources

The working loop is [working-principle.md](working-principle.md). Visual Craft stays on the shadcn install pipe. `scripts/import-registries.mjs` reads each public registry index and adds every free record that does not need an API key. A record stays only when its JSON returns HTTP 200, the path is not a Pro item, and the license is free. The catalog currently holds 1062 records. Hand-written limits on the original records are kept.

Each record has one lane: `style`, `structure`, `motion`, `icons`, or `illustration`. `find-component` can filter by that lane. With a lane set, the reply is at most sixteen records, interleaved by source so one library does not fill the list. Without a lane, the list is not cut. An unnamed first-screen effect is not forced to `hero-spotlight`. The agent picks that effect with `find-component` on the open Motion lane.

## Accepted registries

These namespaces are written into `components.json` by `scripts/connect.mjs`.

| Namespace | JSON | What the catalog takes |
| --- | --- | --- |
| shadcn | `https://ui.shadcn.com/r/styles/new-york/{name}.json` | Free blocks, UI, and themes. Examples and internal items stay out. Install by name so the CLI uses the project style. |
| `@aceternity` | `https://ui.aceternity.com/registry/{name}.json` | Free UI and components. Blocks, templates, and JSON that returns 401 stay out. |
| `@react-bits` | `https://reactbits.dev/r/{name}.json` | The TypeScript + Tailwind flavor (`-TS-TW`) only. Those records are Motion. |
| `@magicui` | `https://magicui.design/r/{name}.json` | Free UI. Examples and Pro stay out. |
| `@velora` | `https://velora.colorlib.com/r/{name}.json` | Free UI and blocks. MIT. |
| `@cult-ui` | `https://www.cult-ui.com/r/{name}.json` | Free UI and components. MIT. |
| `@kibo-ui` | `https://www.kibo-ui.com/r/{name}.json` | Free UI, including gantt and sandbox, when the files do not replace `button`, `input`, or `select`. |
| `@motion-primitives` | `https://motion-primitives.com/c/{name}.json` | Free UI. MIT. |

Lucide stays the icon set (`iconLibrary` is not rewritten).

`apply-style` maps open lanes to registries:

- Style and Icons: no registry list. Style is a theme record. Icons stay Lucide.
- Structure: shadcn, `@kibo-ui`, `@cult-ui`.
- Motion: `@velora`, `@cult-ui`, `@motion-primitives`, `@react-bits`, `@magicui`, `@aceternity`.
- Illustration: `@velora`, `@cult-ui`.

A date field can still be the shadcn calendar (`form-calendar`). The kanban record is `data-kanban`. Kibo gantt is its own record.

Velora tokens named `--brand` stay on the current primary when Style is closed. A Velora install does not replace the theme.

Tabler is not a registry. The catalog record `icon-tabler` is a procedure: install `@tabler/icons-react` only for one named icon that Lucide does not have. `iconLibrary` stays `lucide`.

## Refused

- 21st.dev, `@21st`, and any install that needs `api_key=`. The free plan is capped, some blocks have no clear license, and logo search is out of scope.
- Mantine and MUI. They are free and need no key, but they replace the component system. Visual Craft installs one shadcn record.
- awesome-shadcn-ui and awesome-ui-component-libraries. They are indexes for picking registries, not install URLs. The agent does not open them at runtime.
- Other MCP servers (React Bits, Velora, Cult, 21st). One server remains: Visual Craft. No new tools were added.
- Origin items whose names are `comp-485` style, and Coss primitives `@coss/button`, `@coss/input`, and `@coss/select`. The public Origin index was not a stable free registry. Records whose files replace an existing `button`, `input`, or `select` are skipped.
- Cult UI paid templates, including AI SDK Agents.
- Aceternity blocks and templates, plus Aceternity component JSON that answers 401.
- React Bits flavors other than `-TS-TW`, React Bits Pro, and Magic UI Pro.
- Registry examples, internal items, and the whole Tabler icon set. Rewriting `iconLibrary` to Tabler stays refused.
