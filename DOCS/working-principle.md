# Working principle

This is the basis of Visual Craft. The always-applied rule in `rules/visual-craft.mdc` is this loop, and `scripts/connect.mjs` copies that file into a product. The page that fixed the principle is the first full-catalog landing, `experiments/walrus/full/one`, at port 5201. The user kept that page. The second landing on the same rule stayed inside the old short list and is not the model.

Earlier tests are the record of how this text was chosen. They do not replace this file.

- `DOCS/walrus-routing-experiment.md` — the short loop beat the longer always-applied rule.
- `DOCS/walrus-style-experiment.md` — extra taste-skill steps did not raise the catalog share.
- `DOCS/catalog-lanes-experiment.md` — an extra lane sentence in the rule did not raise the share. The tool description already asks for a lane.
- `DOCS/full-catalog-landings.md` — the same short loop, on the full catalog, produced the page kept above.
- `DOCS/catalog-sources.md` — what the catalog accepts and refuses.

## The loop

The user's request is the brief. A taste skill may recommend, ask, or warn. It does not pick the block, and it does not remove a named effect.

1. Call `apply-style` with the user's words. A lane it closes stays closed.
2. Before adding a block, call `find-component`. Pass the open lane. With a lane set, the reply is at most sixteen records, interleaved by source.
3. Call `check-license` before the install.
4. Install the command the catalog names. A `procedure` record has no command: follow `when` and `limits`.
5. Do not draw a lookalike. Do not invent a second version of a block the catalog already has.
6. After the visual edit, call `check-visual` before the reply. Do not wait for a separate request.

The server does not write files. Commands it returns run in this project.

`rules/visual-craft.mdc` states steps 2 through 6 only. That shorter text is what the kept page followed. `apply-style` and the lane argument stay in the skill, because closed lanes and the sixteen-record spread depend on them. The kept page called `apply-style` once and passed a lane on every lookup without those lines being in the always-applied rule.

## What the catalog is

The catalog is the full free set: 1062 records in `skills/visual-craft/catalog.yaml`. The agent does not assemble a page from a fixed handful such as `hero-spotlight`, `background-aurora`, `background-particles`, and `card-stack`. It searches, then installs the records the search returns, including records from more than one registry.

Registries, the lane map, and the refusals are in `DOCS/catalog-sources.md`.

## What stays out of the loop

These were tried in front of the loop and are not part of the basis:

- A list of taste skills in the always-applied rule (`frontend-design`, `web-design-guidelines`, `review-animations`, `landing-copy`).
- A sentence that repeats the lane rule already written on `find-component`.
- Extra MCP tools beyond `apply-style`, `find-component`, `check-license`, and `check-visual`.

Those skills can still recommend after a catalog install. They do not run instead of the loop.

## Stack

Installs run only in a React and Tailwind product that already has `components.json`. Anything else stops before an install. A paid registry, someone else's logo, Icons8, and a bulk or premium Lottie file stay a refusal.
