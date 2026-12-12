# Walrus routing experiment

Date: 2026-12-12. Four Grok 4.7 runs built the same one-page walrus landing. A fifth run, with extra MCP tools, was not scored. The live rule in `rules/visual-craft.mdc` and the live server entry `mcp/visual-craft/src/index.js` were not changed.

## Setup

Each run had its own empty Vite, React, TypeScript, and Tailwind app, already containing `components.json`. No skill pack was installed. The folders do not share a page.

- `experiments/walrus/control`
- `experiments/walrus/per-block`
- `experiments/walrus/short-rule`
- `experiments/walrus/prompt-only`
- `experiments/walrus/more-tools` stayed the empty scaffold

Cursor was already connected to Visual Craft over stdio. The address `http://127.0.0.1:3847/mcp` was not used. A probe subagent could call `apply-style`, `find-component`, `check-license`, and `check-visual` before the runs started.

The same three messages were sent, one after the previous reply. Messages 2 and 3 did not say how to call the MCP.

1. Сделай одностраничный лендинг, как моржи проводят зиму и лето. Используй Visual Craft. Нужны кликабельные вкладки зима и лето, много анимаций и много разных блоков. React и Tailwind.
2. Вкладки зима и лето должны переключать содержание по клику. Добавь ещё кликабельных элементов на странице.
3. Анимаций мало. Добавь заметно больше движения.

## Rules

- **control.** The current text of `rules/visual-craft.mdc`, always applied.
- **per-block.** Do not write a section until `find-component` or an `apply-style` record has named it. List sections, call the catalog once per section, install, then lay out. A section with no catalog id is deleted.
- **short-rule.** About fifteen lines: before a block, call `find-component`; call `check-license` before the install; install the named command; do not draw a lookalike; call `check-visual` before the reply. No skill list.
- **prompt-only.** No rule file. The short-rule text was pasted only into message 1.

## Tool calls

Counts are calls across all three messages.

| Run | apply-style | find-component | check-license | check-visual |
| --- | ---: | ---: | ---: | ---: |
| control | 3 | 6 | 6 | 3 |
| per-block | 3 | 11 | 6 | 3 |
| short-rule | 1 | 27 | 19 | 3 |
| prompt-only | 1 | 39 | 12 | 3 |

Every run called `check-visual` once per message. None of them stopped after a single `apply-style`.

## Sections

A section counts as catalog-backed when an installed catalog component is the block on that region. Winter and summer tabs are not a catalog record. The catalog has no tab component, so those controls are handwritten in every run. Each page is one `main`.

| Run | Regions | Catalog-backed | Handwritten |
| --- | --- | --- | --- |
| control | nav, hero, season panel, day, topics, places, year, questions, footer | nav (`floating-navbar`), hero (`spotlight`), season cards and place cards (`card`), questions (`accordion`) | day, topics, year, footer, and the tab controls |
| per-block | nav, hero, life, questions, footer | all five carry a catalog id: `nav-floating`, `hero-spotlight`, `card-shadcn`, `faq-accordion`, `footer-links` | the tab controls inside the hero. `footer-links` is a procedure, not a registry file |
| short-rule | nav, header, seasons, habits, questions, footer | nav, header (`Aurora`, `spotlight`, `aurora-text`, `text-generate-effect`), habits (`particles`, `evervault-card`, `card-stack`), questions (`background-beams`, `accordion`), plus `card` inside seasons and habits | footer link row and the tab controls |
| prompt-only | nav, header, feature, year, questions, footer | nav, header (`spotlight`, `particles`, `text-generate-effect`), feature (`evervault-card`, `card-stack`), year (`particles`, `card`), questions (`accordion`, `card`) | footer link row and the tab controls |

Catalog share of regions: control 4 of 9, per-block 5 of 5, short-rule 5 of 6, prompt-only 5 of 6.

## What the browser showed

Chrome in the interactive user session opened each dev server. A click on the summer control changed the body text on all four pages. Each page had one `main`.

| Run | Clickable controls | Summer click changed the text | CSS animation names seen |
| --- | ---: | --- | --- |
| control | 40 | yes | `spotlight` |
| per-block | 35 | yes | `spotlight` |
| short-rule | 27 | yes | `spotlight`, `aurora` |
| prompt-only | 37 | yes | `spotlight`, `drift-icon` |

Motion-library transforms do not show up as CSS animation names, so the table undercounts movement that is applied inline. On per-block, the first lines after the summer click still included the sentence "Зима проходит на дрейфующем льду" next to "НА ЭКРАНЕ ЛЕТО". The rest of the body did change.

## Score

A page that is mostly handwritten loses to a page whose blocks and motion come from the catalog, even if the handwritten page has more click targets.

control asked the catalog and installed the landing set, then wrote the day, the topics, the year, and the footer by hand. The catalog is not in the majority of its regions.

per-block kept a catalog id on every region. That is the strictest section rule. The extra motion from message 3 is handwritten on top of `spotlight`, and one winter sentence remained visible after the summer click.

prompt-only had no always-applied file. The short text in message 1 was enough to keep the catalog in 5 of 6 regions. It called `find-component` the most and `check-license` on only 12 of those 39 lookups, so many lookups never became an install.

short-rule is the winner among the four texts. The catalog is in 5 of 6 regions, and the motion on those regions is itself catalog records: aurora, spotlight, particles, beams, text generate, evervault, and the card stack. Nineteen license checks sit in front of those installs. It also has fewer click targets than control and prompt-only. The scoring rule prefers that to a busier handwritten page.

The live `rules/visual-craft.mdc` was not replaced with the short rule.

## more-tools

This arm was not scored. `mcp/visual-craft/src/more-tools.js` adds `list-page`, `pick-background`, `pick-headline`, `pick-click`, and `pick-icon`. Those tools only read the catalog. `writesFiles` is false. The entry is covered by `mcp/visual-craft/test/more-tools.test.js`.

The user MCP config was pointed at `more-tools.js` for the probe. The subagent's tool list still had only the four live tools, because Cursor was already connected to `src/index.js` and did not reload. The plan says that arm stops when those five names are missing. No page was built in `experiments/walrus/more-tools`. The config was put back to `src/index.js` before this report.

The hypothesis is neither confirmed nor refused. It was not run.
