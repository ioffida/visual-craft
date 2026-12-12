# Walrus seasons landing

A strong page on this subject opens on a wide, cold sea that can warm into a low arctic sun, with one animal's year holding the first screen and two season tabs that swap the story without leaving the page.

Winter reads as packed ice, deep blue shadow, and slow drifting motion; summer reads as meltwater, pale gold light, and hauled-out herds, and the same layout changes color, copy, and motion when the tab changes.

Below the hero, distinct blocks take turns: season cards, a day sequence, a place note, a herd field, and a short set of questions, each with its own motion, like a field journal rather than one repeated card.

## Catalog

- Theme: modern-minimal (one theme record).
- Hero: Aceternity spotlight, one first-screen effect, fill tinted to the active season.
- Navigation: floating navbar. The sample login label is removed. Names stay visible at every width.
- Content surfaces: shadcn card, using header, title, description, content, and footer.
- Questions: shadcn accordion. The questions are the winter and summer subject of the request.
- Actions: shadcn button. Press scale is about 0.97.
- Footer: a short row of in-page links. No logo file and no newsletter form.

## Motion

Transform and opacity only, ease-out. Tab changes and section reveals stay near 280ms. The spotlight and the drifting wash are the longer scenes, because the page asked for many animations. Under `prefers-reduced-motion: reduce`, effect transforms are none; color and opacity remain.

Season tabs, the ice and shore buttons, the navigation, and the footer switch the visible season immediately. Cards, hours of the day, detail labels, and herd points are separate buttons: each click replaces the open note.

Motion on top of the spotlight: a particle field, drifting washes, a moving word tide, floating cards, bobbing herd points, and a short rise whenever the season or an open note changes. Under reduced motion the particle field is omitted and those transforms are none.
