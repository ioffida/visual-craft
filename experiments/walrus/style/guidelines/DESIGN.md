# Design

Light consumer page. One theme: tweakcn modern-minimal, installed in `src/index.css`. Do not add a second palette.

## Color

Use the CSS variables from the theme. The spotlight beam uses the primary blue so it stays visible on the white background. The evervault hover keeps the green-to-blue wash that ships with that component.

## Type

- Sans: Inter, for body copy and controls
- Serif: Source Serif 4, for the page title and section headings
- Mono: JetBrains Mono, reserved by the theme

Headings use `text-wrap: balance`. Paragraphs use `text-wrap: pretty`.

## Motion

- The spotlight is the first-screen scene.
- Text generate reveals one supporting line.
- The card stack cycles four moments of the year and can be paused.
- Particles, beams, aurora text, blur text, and a floating ice card add continuous motion. A control stops the decorative loops.
- Season tabs cross-fade with opacity and a short translate, ease-out, under 300ms.
- Press scale is 0.97.
- Under `prefers-reduced-motion: reduce`, transforms are off, color and opacity stay, and the card stack does not autoplay. The four moments then appear as ordinary cards.

## Blocks

Floating navigation, spotlight hero, winter and summer tabs, content cards, one evervault card, card stack, accordion, and a short footer of links. Icons are Lucide.

Winter and summer controls replace the season copy, cards, and ice text on click. Detail buttons, year stops, and the ice actions are the same button component.
