# Full catalog landings

Two Grok 4.7 runs, each in its own folder. The folders do not share source. Both used the short catalog rule. The connected server was the full catalog: 1062 records, and a lane search returns at most sixteen records spread across sources. The live rule `rules/visual-craft.mdc` was not replaced.

## Arms

| Run | Folder | Port |
| --- | --- | --- |
| one | `experiments/walrus/full/one` | 5201 |
| two | `experiments/walrus/full/two` | 5202 |

Both received the same three Russian messages. Messages 2 and 3 were only the user sentences. Neither run reported missing tools or a rejected `lane` argument.

Tool calls, in order apply-style / find-component / of which passed `lane` / check-license / check-visual:

| Run | Calls | Lanes passed to find-component |
| --- | --- | --- |
| one | 1 / 22 / 22 / 41 / 3 | style 2, structure 13, motion 7 |
| two | 3 / 5 / 5 / 10 / 4 | style 1, structure 2, motion 2 |

Every lookup passed `lane`. The short rule does not mention lanes. The tool description does.

## Floor

A region counts as catalog-backed when an installed catalog component is the block on that region. Each page is one `main`. Chrome in the user session clicked a control labeled «Лето» on both pages, and the body text changed.

| Run | Regions | Catalog-backed | Handwritten |
| --- | --- | --- | --- |
| one | nav, header, season, year, questions, footer | nav (`nav-floating`), header (`background-beams`, `magicui-floating-3d-particles`, `background-aurora`, `aceternity-hero-highlight`, `kibo-announcement`, `text-aurora`, `text-blur`, `text-typewriter`, `magicui-morphing-text`, `motion-primitives-text-loop`, `motion-primitives-magnetic`, `motion-primitives-animated-background`), season (`background-light-rays`, `react-bits-animatedcontent-ts-tw`, `text-effect`, `text-shimmer`, `velora-animated-tabs`, `magicui-meteors`), year (`aceternity-tracing-beam`, `velora-lamp`, `card-shadcn`, `shadcn-collapsible`), questions (`faq-accordion`) | footer links, from the `footer-links` procedure |
| two | nav, header, season, year, questions, footer | nav (`nav-floating`), season (`card-shadcn`), year (`card-shadcn`), questions (`faq-accordion`) | header motion, the season tabs, and the footer links |

Catalog share is 5 of 6 on the first page and 4 of 6 on the second. The second page's header is a handwritten word entrance and a handwritten field of motes and bands.

| Run | Clickable controls | Summer click changed the text | One `main` | CSS animation names seen |
| --- | ---: | --- | --- | --- |
| one | 37 | yes | yes | `aurora`, `pulse`, `shimmer`, `meteor`, `flicker`, `scroll` |
| two | 36 | yes | yes | none |

Motion on the first page comes from catalog records: aurora, beams, particles, meteors, a flickering grid, morphing text, a typewriter, a warp, a lamp, click sparks, and the other motion installs listed below. The second page's movement is handwritten in `App.tsx` with `motion`. The only catalog motion record there is `success-status-mark`, the check drawn after a season click. The browser saw no CSS animation name on that page.

The first page clears the floor. The second page keeps one page and a working summer click, and it misses the catalog share and the catalog-motion bar.

## Records beyond the short catalog

The short catalog is the hand-written list that ends at `icon-tabler`. The import begins at `shadcn-alert`. The old handful is `hero-spotlight`, `background-aurora`, `background-particles`, and `card-stack`.

The first page still installs short-catalog motion (`background-aurora`, `background-particles`, `background-beams`, `text-aurora`, `text-effect`, and the other short text and ray records). It also installs records from the import, and those records come from seven registries:

| Registry | Installed import records |
| --- | --- |
| aceternity | `aceternity-hero-highlight`, `aceternity-infinite-moving-cards`, `aceternity-tracing-beam`, `aceternity-wavy-background`, `aceternity-sparkles` |
| magicui | `magicui-magic-card`, `magicui-scroll-progress`, `magicui-text-reveal`, `magicui-meteors`, `magicui-morphing-text`, `magicui-warp-background`, `magicui-floating-3d-particles` |
| velora | `velora-card-stack`, `velora-animated-tabs`, `velora-flickering-grid`, `velora-lamp` |
| motion-primitives | `motion-primitives-text-loop`, `motion-primitives-animated-background`, `motion-primitives-magnetic`, `motion-primitives-spotlight` |
| react-bits | `react-bits-animatedcontent-ts-tw`, `react-bits-clickspark-ts-tw` |
| kibo | `kibo-announcement` |
| shadcn | `shadcn-dialog`, `shadcn-collapsible`, `shadcn-toggle-group` |

`hero-spotlight` is not on the page. The season switch uses `velora-animated-tabs`, a structure record from the import. The short catalog had no tab record, which is why earlier landings drew the tabs by hand.

The second page installs five records, all from the short catalog: `theme-modern-minimal`, `nav-floating` (aceternity), `card-shadcn`, `faq-accordion`, and `success-status-mark` (react-bits). None of them were added by the import. The page avoids the old handful by staying on that smaller set.

## Result

The full catalog is reachable with the short rule. The first landing clears 5 of 6, uses catalog motion, stays one page, and installs imported records from seven registries. The second landing called the catalog and passed `lane` on every lookup, then built the header and the extra motion by hand and never left the short catalog.

No text from this round replaces `rules/visual-craft.mdc`.

After this report, the kept page is `experiments/walrus/full/one`. Its short loop is now the live rule. See `DOCS/working-principle.md`.
