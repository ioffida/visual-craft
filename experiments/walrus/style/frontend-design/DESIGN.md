# Walrus seasons

A one-page account of how a Pacific walrus spends winter and summer. The memorable act is the season switch: winter and summer retint the page, rewrite the day, and move a wash between the two halves of the year.

## Palette

Six named colors. Winter is the default. Summer swaps the field, water, and skin wash. Hide stays put, because it is the animal, not the weather.

- Fjord ink `#16323C` — text in both seasons
- Pack ice `#D5E3EA` — winter background
- Foam `#E4F0EC` — summer background
- Lead `#1B4C5C` — winter water, buttons, spotlight
- Shelf `#1A6B64` — summer water, buttons, spotlight
- Hide `#6E4B3A` — the scientific name only

Skin washes are small surfaces, not the page: cold flush `#E7C9CC` in winter, heat flush `#F3D0CE` in summer. They name blood near the skin. They are not the ground.

## Type

- Syne (500, 700) for headings, navigation, and buttons. Wide and blunt, like the animal’s face. It replaces the theme’s Inter.
- Source Serif 4 for body copy, the serif already named by the installed theme. Line height about 1.65. Measure under 65 characters.

No monospace labels. No all-caps eyebrows. Headlines are not one colored word inside a neutral sentence.

## Layout

Left aligned. The first screen is the season itself: a spotlight, a full headline, and two buttons pinned to the bottom of the viewport so the choice is the first act.

```
spotlight + drifting water line
Зимой морж живёт
на кромке льда
lead, 65ch
[ Зима ]  [ Лето ]

year card
  [ winter half | summer half ]  wash slides to the active half

prose column                 one place card
day: full card
     indented dive card with a footer
                    small card, pushed right
wide skin card in the flush color
food, prose only
accordion
footer links: Зима, Лето, Вопросы
```

The day is a sequence, so the cards step down the page. They are not three equal tiles.

## Principles

The winter and summer tabs rewrite the headline, the lead, the places, the day, and the skin note on the same click. The year halves are a second pair of controls for that switch. Place names, parts of the day, and prey names are separate clicks: each opens its own sentence in the installed card or in the food paragraph. Catalog blocks stay the blocks that were installed: spotlight, floating navigation, button, card slots, accordion.

## Review

Checked against the generic tells and revised before build:

- Ground is pack ice or foam, not warm cream, and there is no terracotta page accent.
- Ink is fjord teal, not near-black with an acid green.
- Cards do different jobs and sit in different places. Food is prose. The skin note is one wide flush card.
- No tracked all-caps labels, no middle-dot metadata, no arrow suffixes, no 01/02/03 markers.
- The hero is not a giant statistic.

## Motion

The request asks for a lot of motion, so the skill note about using less motion does not apply. Movement stays on transform and opacity, ease-out.

- Spotlight entrance on the first screen.
- A field of large floes slides and bobs, and a convoy crosses the hero. Scroll pushes that field.
- A rush row and a tall tide cross the screen when the season changes.
- Headline words rise one after another. The lead slides in from the side.
- The active season tab is a pill that travels between Зима and Лето.
- The season panel rises into place. Place names and day steps stagger in. Detail cards slide when a control is clicked.
- A second convoy crosses the day and the food sections. Questions and the footer enter on scroll.
- Buttons press to scale 0.97. Navigation fades and slides in after scroll.

Under `prefers-reduced-motion: reduce`, those transforms are removed. Color and opacity remain. The moving wash and the tab pill become a static fill.
