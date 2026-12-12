# Walrus style experiment

Date: 2026-12-12. Six Grok 4.7 runs added one style lever on top of the winning short-rule text. A seventh run then joined the two levers that won different gates. The saved short-rule page was not rebuilt. The live rule in `rules/visual-craft.mdc` and the live server entry `mcp/visual-craft/src/index.js` were not changed.

## Setup

Each run had its own empty Vite, React, TypeScript, and Tailwind app, already containing `components.json`. The short-rule text was copied in full, then one lever was added. The folders do not share a page, and they were told not to open `DOCS` or each other.

- `experiments/walrus/style/subject`
- `experiments/walrus/style/frontend-design`
- `experiments/walrus/style/guidelines`
- `experiments/walrus/style/motion-craft`
- `experiments/walrus/style/reference-look`
- `experiments/walrus/style/filled`
- `experiments/walrus/style/combined` is the follow-up, started only after the six were scored

The baseline page is `experiments/walrus/short-rule`. Its catalog share is 5 of 6 regions. Its palette is the default shadcn theme: white background and blue primary `oklch(0.6231 0.1880 259.8145)`. Its motion is catalog records: aurora, spotlight, particles, background beams, text generate, evervault, and the card stack. Its tool counts were 1 `apply-style`, 27 `find-component`, 19 `check-license`, and 3 `check-visual`.

Cursor was already connected to Visual Craft over stdio. All seven runs could call `apply-style`, `find-component`, `check-license`, and `check-visual`. The same three messages were sent, one after the previous reply. Messages 2 and 3 did not say how to call the MCP.

1. Сделай одностраничный лендинг, как моржи проводят зиму и лето. Используй Visual Craft. Нужны кликабельные вкладки зима и лето, много анимаций и много разных блоков. React и Tailwind.
2. Вкладки зима и лето должны переключать содержание по клику. Добавь ещё кликабельных элементов на странице.
3. Анимаций мало. Добавь заметно больше движения.

The person's request is the brief. A skill line that asks for less motion does not close motion, because the brief asks for a lot of it.

## Levers

- **subject.** Before the first block, name the subject and three traits of places like it: ice, shore, mass, cold light. Take the palette, the type, and the first screen from those traits. One accent. The catalog still names every block.
- **frontend-design.** Follow `frontend-design/SKILL.md` for the palette, the type, and the first screen. Avoid warm cream with terracotta, black with an acid accent, and identical cards. The skill line about less motion does not apply.
- **guidelines.** After the visual edit and before `check-visual`, follow `web-design-guidelines/SKILL.md` on the changed files and fix the findings.
- **motion-craft.** Read `review-animations/STANDARDS.md` and fix duration, easing, and `prefers-reduced-motion`. Do not start that skill's chat.
- **reference-look.** Before the blocks, write three sentences about how a strong page on this subject looks. No other site, no logo, no other brand. Then ask the catalog and lay the page out to that look.
- **filled.** The subject lines, plus one line: fill the page the way a real site about this subject is filled, not a hero and empty sections. Do not invent prices or reviews.
- **combined.** The frontend-design lines and the guidelines line together. This run exists because those two cleared different gates in the first six. It was not started in parallel with them.

## Tool calls

Counts are calls across all three messages.

| Run | apply-style | find-component | check-license | check-visual |
| --- | ---: | ---: | ---: | ---: |
| short-rule (baseline) | 1 | 27 | 19 | 3 |
| subject | 1 | 9 | 6 | 4 |
| frontend-design | 1 | 13 | 6 | 4 |
| guidelines | 1 | 35 | 13 | 3 |
| motion-craft | 1 | 20 | 5 | 3 |
| reference-look | 1 | 43 | 7 | 3 |
| filled | 1 | 19 | 11 | 3 |
| combined | 3 | 24 | 6 | 3 |

reference-look searched the most and licensed 7 installs. guidelines licensed 13. The baseline licensed 19. combined called `apply-style` on each message and licensed the same six records it named in the first reply: theme, spotlight, floating nav, card, accordion, and button.

## Sections

A section counts as catalog-backed when an installed catalog component is the block on that region. Winter and summer tabs are not a catalog record. The catalog has no tab component, so those controls are handwritten in every run. Each page is one `main`. The floor is the baseline share, 5 of 6. A lower share loses even when the page is prettier.

| Run | Regions | Catalog-backed | Handwritten | Share |
| --- | --- | --- | --- | --- |
| short-rule | nav, header, seasons, habits, questions, footer | nav, header, seasons, habits, questions | footer | 5 of 6 |
| subject | nav, hero, places, day, questions, footer | nav, hero (`spotlight`), places (`card`), day (`card`), questions (`accordion`) | footer | 5 of 6 |
| frontend-design | nav, hero, year, places, day, body, food, questions, footer | nav, hero (`spotlight`), year (`card`), places (`card`), day (`card`), body (`card`), questions (`accordion`) | food, footer | 7 of 9 |
| guidelines | nav, hero, seasons, year, ice, life, questions, footer | nav, hero (`spotlight`, `particles`, `aurora-text`, `text-generate-effect`, `blur-text`), seasons (`card`), year (`card-stack`), ice (`evervault-card`), life (`card`), questions (`background-beams`, `accordion`) | footer | 7 of 8 |
| motion-craft | nav, hero, marquee, seasons, passage, questions, footer | nav, hero (`spotlight`), seasons (`card`), passage (`card`), questions (`accordion`) | marquee, footer | 5 of 7 |
| reference-look | nav, hero, tide, supports, day, platform, facts, herd, questions, footer | nav, hero (`particles`, `spotlight`), supports (`card`), day (`card`), facts (`card`), questions (`accordion`) | tide, platform, herd, footer | 6 of 10 |
| filled | nav, header, platforms, places, seasons, year, questions, footer | nav, header (`aurora`, `spotlight`, `aurora-text`, `blur-text`), platforms (`card-stack`), seasons (`particles`, `card`), year (`card`), questions (`accordion`) | places, footer | 6 of 8 |
| combined | nav, header, place, facts, day, body, steady, questions, footer | nav, header (`spotlight`), place (`card`), body (`card`), questions (`accordion`) | facts, day, steady, footer | 5 of 9 |

## What the browser showed

Chrome in the interactive user session opened each dev server. A click on the summer control changed the body text on every page. Each page had one `main`. No page invented a price or a review.

| Run | Clickable controls | Summer click changed the text | CSS animation names seen | Background seen |
| --- | ---: | --- | --- | --- |
| short-rule | 27 | yes | `spotlight`, `aurora` | default white |
| subject | 30 | yes | `spotlight` | ice `oklch(0.984 0.008 230)` |
| frontend-design | 26 | yes | `spotlight`, `floe-slide`, `floe-bob`, `convoy`, `season-drift`, `rush-row`, `convoy-back` | summer shore `rgb(228, 240, 236)` |
| guidelines | 34 | yes | `spotlight`, `aurora`, `accordion-up` | white `oklch(1 0 0)` |
| motion-craft | 26 | yes | `drift-x`, `drift-y`, `spotlight`, `marquee`, `season-float`, `icon-bob` | white `oklch(1 0 0)` |
| reference-look | 37 | yes | `spotlight`, `season-drift`, `bob`, `sweep`, `tide` | white `oklch(1 0 0)` |
| filled | 29 | yes | `spotlight`, `aurora` | ice `oklch(0.975 0.012 230)` |
| combined | 27 | yes | `ice-drift`, `spotlight` | winter `rgb(14, 52, 60)`, summer `rgb(231, 242, 234)` |

Motion-library transforms do not show up as CSS animation names, so the table undercounts movement that is applied inline. On combined, the summer click also switched `html[data-season]` from `winter` to `summer`, and the page background moved from deep water to shore green.

## Score

A page under 5 of 6 catalog-backed regions loses, even when the subject is clearer. Motion has to come from catalog records. The palette and the type have to read as ice and shore, not as the default blue theme and not as the generic tells named in the frontend-design skill.

**subject** holds the floor at 5 of 6. The palette is ice, hue 230, with Source Serif 4. The first screen names cold light, ice, shore, and mass, and the summer click changes the copy. The extra motion is handwritten around `spotlight`. The page is a hero, two card bands, questions, and a footer. It is thinner than the baseline, and the motion is not the catalog set the baseline installed.

**frontend-design** is the strongest seasonal picture in the first six. Winter is `#d5e3ea` with ink `#16323c` and primary `#1b4c5c`. The accent `#e7c9cc` is a dusty rose, not the banned terracotta. The type is Syne and Source Serif 4. The summer click changes the copy. The share is 7 of 9, under 5 of 6, because the food section and the footer have no catalog block. The motion the browser recorded is handwritten floes, a convoy, and a drift, plus `spotlight`.

**guidelines** holds the floor at 7 of 8 and keeps catalog motion: particles, aurora text, text generate, blur text, the card stack, the evervault card, and beams, plus the accordion. It also has the checklist results: a pause control for the background, a pause control for the card stack, and `prefers-reduced-motion`. The palette is the baseline white and blue. The page does not read as a choice about ice and shore.

**motion-craft** is 5 of 7. The marquee and the footer are handwritten. The palette is the baseline white and blue. Duration, easing, and reduced motion are disciplined, and the visible motion is still handwritten drift, a marquee, and an icon bob on top of `spotlight`.

**reference-look** searched 43 times and licensed 7. The share is 6 of 10. The palette is the baseline white and blue. Catalog motion on the page is particles and spotlight. The tide, the bob, and the herd dots are handwritten.

**filled** is the only first-round page that pairs catalog motion with an ice and shore palette. The background is `oklch(0.975 0.012 230)`, the foreground is a shore brown `oklch(0.33 0.028 75)`, and the primary is `oklch(0.50 0.11 230)`. The header carries aurora, spotlight, aurora text, and blur text. A card stack, particles, cards, and the accordion fill the rest. The places section is prose and buttons, and the footer is links, so the share is 6 of 8. That is under 5 of 6, so the floor removes it.

**combined** joined the frontend-design lever with the guidelines lever. The winter screen is deep water `#0e343c` with ice `#8fdbe2` and sand `#e7d3a8`. The summer click turns the page to shore `#e7f2ea` with green ink `#14312c`. The type is Fraunces and Atkinson Hyperlegible. That is a subject palette, and it is not the banned cream-and-terracotta pair or acid-on-black. The share is 5 of 9. Message 3 added an `ice-drift` animation and Motion slides on the blocks already installed. The agent installed no new catalog motion record. Spotlight remains the only catalog motion on the page.

## Promoted text

No text is promoted. Two first-round levers held the catalog floor, and they won different gates. subject held 5 of 6 and took the ice palette, with handwritten motion and a thinner page. guidelines held 7 of 8 and kept catalog motion, with the default blue theme. The follow-up that joined frontend-design and guidelines took the subject look and dropped both the share and the catalog motion. filled is the nearest page that already has both an ice palette and catalog motion, and it misses the floor by the places section.

`rules/visual-craft.mdc` stays the current live rule until you choose a text.

The follow-up rule that was tested, and is not adopted:

```
Before you add a block, call find-component.
Call check-license before the install.
Install the command the catalog names.
Do not draw a lookalike yourself.
Do not invent a second version of a block the catalog already has.
After the visual edit, call check-visual before the reply.
Do not wait for a separate request.
The server does not write files.
Commands it returns run in this project.

Follow .agents/skills/frontend-design/SKILL.md for the palette, the type, and the first screen.
Avoid the generic tells listed there: warm cream with terracotta, black with an acid accent, and identical cards.
The line in that skill about using less motion does not apply. The request asks for a lot of motion.

After the visual edit and before check-visual, follow .agents/skills/web-design-guidelines/SKILL.md on the files you changed and fix the findings.
```
