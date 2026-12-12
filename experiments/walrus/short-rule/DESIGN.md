# Design

Light consumer page on the modern-minimal theme. One story: how Pacific walruses spend winter and summer.

## Type

- Sans: Inter for interface and body copy.
- Serif: Source Serif 4 for the page title.
- Mono: JetBrains Mono, reserved for the theme. Do not set a second display face.

## Color

Tokens live in `src/index.css`. The page stays on the light theme. Winter uses a blue spotlight and aurora. Summer uses sand, meltwater green, and the same blue. Cards, buttons, and the accordion keep the theme surfaces.

## Motion

Catalog scenes stay as installed: spotlight, aurora, text generate, card stack, and the evervault hover. Season changes and card entrance use opacity and transform, ease-out, under 300ms. Press scale is 0.97. Under `prefers-reduced-motion: reduce`, effect transforms are cleared and color plus opacity remain.

## Blocks

Registry files in `src/components` stay the installed components. The page composes them from `src/App.tsx`. Do not draw a second hero, card, navbar, or accordion.

Winter and summer are the installed button. A click swaps the line under the title, the story cards, the day cards, the frame, and the questions. Story cards and frame buttons open one piece of copy at a time.

Motion on the page is the installed spotlight, aurora, text generate, blur text, aurora text, masked heading, particles, beams, card stack, and evervault hover, plus season entrances. Continuous loops pause when reduced motion is requested.
