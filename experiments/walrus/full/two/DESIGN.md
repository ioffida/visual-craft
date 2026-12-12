# Design

Light consumer page on the modern-minimal theme. One theme record, no second palette, no logo, no prices, and no reviews.

## Type and color

- UI: Inter. Titles: Source Serif 4. Labels: JetBrains Mono.
- Surfaces use the theme tokens: background, card, muted, accent, primary, border.
- Winter is a cooler wash of primary. Summer uses the theme accent. Both stay inside the installed theme.

## Clicks

Winter and summer are one tab pair. A click replaces the season story, the day steps, and the places. Story titles, day steps, places, shared traits, and the year are separate buttons: each click replaces the open card. Winter and summer in the year row also switch the season tabs.

## Blocks

- Floating navigation from the catalog. The sample Login control is removed. No brand mark.
- Content uses the catalog card: header, title, content, and footer.
- Questions use the catalog accordion. The questions are the winter and summer topic from the request.
- Footer is a short row of in-page links: winter, summer, year, questions.

## Motion

- Feedback on a click: the season panel slides, the highlight pill travels, and the open card slides in. Each tween is opacity plus transform, ease-out, under 300ms.
- The season switch runs the catalog status mark from idle, through running, to a check.
- The hero keeps a longer drifting field — falling marks in winter, drifting marks in summer — because the request asked for more motion. Transform and opacity only.
- Press scale is about 0.97.
- Under `prefers-reduced-motion: reduce`, opacity can change and effect transforms are set to none.
