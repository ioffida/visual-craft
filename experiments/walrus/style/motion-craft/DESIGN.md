# Design

One light consumer theme: Modern Minimal from tweakcn. No second palette and no illustrated scene.

## Type

Inter for interface text. Source Serif 4 for headlines. Both come from the theme tokens.

## Color

Use the theme tokens only: background, foreground, primary, secondary, muted, accent, card, and border. Season changes swap copy and motion, not a new color system.

## Motion

Interface motion uses transform and opacity, the strong ease-out curve, and stays under 300ms. The season indicator and the season panel move on screen with ease-in-out or ease-out at 280ms. Press feedback is scale 0.97 for 160ms. Stagger between words, cards, and place buttons is 50ms. Continuous scenes — drifting color fields, the spotlight, the season title, and two linear marquees — run longer because they are constant motion, not a control. Hover lift is only for a fine pointer.

Under `prefers-reduced-motion: reduce`, color and opacity remain and effect transforms are set to none.

## Blocks

Catalog records: floating navbar, spotlight hero, card, accordion, lucide icons, and a short footer of in-page links. Winter and summer tabs are the page feature. The sample Login control is not part of the page.
