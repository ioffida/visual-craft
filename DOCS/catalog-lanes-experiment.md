# Catalog lanes experiment

Four Grok 4.7 runs, each in its own folder. The folders do not share source. The live rule `rules/visual-craft.mdc` was not replaced.

The connected server was the updated Visual Craft process: `find-component` accepts `lane`, and a lane search returns at most eight records. Accepted registries and refusals are listed in `DOCS/catalog-sources.md`.

## Arms

| Run | Folder | Instruction | Port |
| --- | --- | --- | --- |
| short-rule | `experiments/walrus/lanes/short-rule` | The short catalog loop from the earlier routing winner | 5191 |
| lane-line | `experiments/walrus/lanes/lane-line` | That same text plus one sentence: for each open lane, call `find-component` with that lane and do not install a block from a closed lane | 5192 |
| animation-only | `experiments/walrus/lanes/animation-only` | The lane sentence, on a page that already had one button | 5193 |
| kanban | `experiments/walrus/lanes/kanban` | The lane sentence, on a blank page | 5194 |

The two landings received the same three Russian messages. Messages 2 and 3 were only the user sentences. The narrow tasks received one message each.

Tool calls, in order apply-style / find-component / of which passed `lane` / check-license / check-visual:

| Run | Calls | Lanes passed to find-component |
| --- | --- | --- |
| short-rule | 1 / 25 / 24 / 20 / 4 | style 2, structure 12, motion 10 |
| lane-line | 1 / 32 / 32 / 18 / 3 | style 3, structure 14, motion 15 |
| animation-only | 1 / 3 / 3 / 1 / 2 | motion 3 |
| kanban | 1 / 4 / 4 / 2 / 3 | style 2, structure 1, motion 1 |

The short-rule file does not mention lanes. Twenty-four of its twenty-five lookups still passed `lane`, because the tool description tells the caller to pass one.

## Landings

A region counts as catalog-backed when an installed catalog component is the block on that region. Winter and summer tabs are handwritten on both pages. The catalog has no tab record. Each page is one `main`. Chrome in the user session clicked a summer control on both pages, and the body text changed.

| Run | Regions | Catalog-backed | Handwritten |
| --- | --- | --- | --- |
| short-rule | nav, header, season, year, questions, footer | nav (`floating-navbar`), header (`aurora`, `spotlight`, `aurora-text`, `text-effect`, `text-highlighter`), season (`blur-text`, `particles`, `light-rays`, `typewriter`, `card`), year (`dot-grid`, `text-shimmer`, `card-stack`, `text-generate-effect`, `evervault-card`), questions (`background-beams`, `accordion`) | footer links and the tab controls |
| lane-line | nav, header, season, year, questions, footer | nav (`floating-navbar`), header (`particles`, `spotlight`, `text-shimmer`, `aurora-text`, `text-highlighter`, `typewriter`), season (`aurora`, `blur-text`, `text-generate-effect`, `card-stack`, `text-effect`, `evervault-card`, `card`), year (`text-animate`, `card`), questions (`accordion`) | footer links and the tab controls |

Catalog share is 5 of 6 on both pages. Motion on those regions comes from catalog records. A season change also uses a short handwritten slide. Both pages stay one page.

| Run | Clickable controls | Summer click changed the text | CSS animation names seen |
| --- | ---: | --- | --- |
| short-rule | 32 | yes | `spotlight`, `aurora`, `shimmer`, `pulse` |
| lane-line | 22 | yes | `spotlight`, `aurora`, `shimmer`, `pulse` |

Both landings clear the floor: catalog share at least 5 of 6, motion from catalog records, one page. The extra sentence produced more lane lookups, especially motion, and every lookup carried a lane. It did not put a catalog block on the footer, so the share stays 5 of 6.

## Narrow tasks

The win is an empty closed lane.

animation-only asked for only the animation on the existing Save button. `apply-style` closed Style and Structure and opened Motion. The three lookups stayed on Motion. The install was `button-shimmer` (`@velora/shimmer-button`). A first edit wrote the shimmer keyframes into `src/index.css`. `check-visual` rejected that file as a Style change, and the keyframes moved into the component CSS. The page still has one button, the label is still «Сохранить», `iconLibrary` is still `lucide`, and the CSS animation name is `shimmer`. This arm wins.

kanban asked to add a kanban and to use Visual Craft. The lookup found `data-kanban` (`@kibo-ui/kanban`), and the board is on the page: the text includes a To do column. No shader file was installed. A theme was installed: `theme-vercel` is in `src/index.css`. This arm does not win.

The theme is what the server plan asks for. `apply-style` on that sentence opens Style, Structure, and Motion, and its picks are `theme-modern-minimal` and `hero-spotlight`. The word `visual` inside "Visual Craft" matches the page-request pattern, so the lanes open as they would for a landing. The lane sentence only skips a lane the server has already closed. It does not close Style once that word has opened it. The run installed a theme record, `theme-vercel`, rather than the named `theme-modern-minimal` pick, and it left the spotlight pick uninstalled.

## Result

The lane argument on `find-component` is what the landings used. The short rule already reaches 5 of 6 with catalog motion, and the added sentence does not raise that share. The animation-only sentence holds: Style and Structure stay empty. The kanban sentence does not hold while "Visual Craft" opens Style and the plan still picks a theme.

No text from this round replaces `rules/visual-craft.mdc`.
