# Design

Catalog theme: `theme-modern-minimal`.

One light consumer theme. White background, blue primary, Inter for interface text, Source Serif 4 for headlines, JetBrains Mono for short labels. Seasonal change swaps copy and motion inside the theme. It does not install a second theme.

## Sections

| Catalog id | Role |
| --- | --- |
| `nav-floating` | Top bar. Sample Login label removed. Names stay visible without an icon pack. |
| `hero-spotlight` | First screen. Spotlight uses the theme primary. Winter and summer tabs, plus a scene button, switch the page copy. |
| `card-shadcn` | Clickable topic cards, a day-step control, and season buttons. The open story follows both the topic click and the season. |
| `faq-accordion` | Question chips open an accordion item. |
| `footer-links` | Winter, summer, and in-page links. |

Pricing is not on the page. The request does not name prices or plans.

## Motion

Press feedback stays under 300ms, ease-out, scale about 0.97. Transform and opacity only.

Longer scenes run because the page asks for visible motion: drifting orbs, ice floes and falling marks in winter, wide water bands in summer, a moving sun dial, staggered headlines, and season changes that slide the story. Choosing a topic, a day step, or a question also moves that control. `success-status-mark` spins, then draws a check after the season settles.

Under `prefers-reduced-motion: reduce`, color and opacity stay, and effect transforms are set to none.
