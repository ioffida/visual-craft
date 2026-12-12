# Walrus seasons

One page about how walruses spend winter and summer. The season control changes the copy. No prices, reviews, or logo.

## Color

Winter opens the page. It is lead water and ice glaze, not a black field and not an acid accent.

- Lead water `#0E343C` — page background
- Ice glaze `#E7F6F7` — text
- Breath hole `#8FDBE2` — selected control
- Pack shadow `#164652` — cards
- Tusk `#E7D3A8` — small warm note on the cold field

Summer is lichen shore and flushed hide, not warm cream and not terracotta.

- Lichen `#E7F2EA` — page background
- Cove ink `#14312C` — text
- Shallow sea `#1B6568` — selected control
- Flushed hide `#F0D2CC` — accent wash
- Foam `#F7FBF8` — cards

## Type

Fraunces carries headlines. Atkinson Hyperlegible carries body text and controls. One serif, one sans. No monospace labels.

Body lines stay under about 66 characters. Headlines are left aligned.

## Layout

The first screen is a full viewport. A spotlight sits behind a left-aligned headline, with winter and summer as the first action. Those two controls replace the headline, the lede, and every later season sentence. Later sections change shape: a split story and one card, a row of condition buttons with one reading panel, a numbered day whose steps are buttons beside one reading panel, two unequal cards, a short prose band with a second winter/summer pair, questions, and a footer of in-page links.

```
[ spotlight ]
headline
[ Зима | Лето ]
paragraph

place story .......... one card

[ Отдых | Море | Забота ]  -> one season paragraph

[ 1 ] [ 2 ]
[ 3 ] [ 4 ]  -> the chosen step

wide card ...... narrow card

steady sentence

questions

footer links
```

## Motion

The spotlight is the first-screen effect, then it keeps a slow four-second drift. Choosing winter or summer slides the headlines and paragraphs across the page in a short cascade, and the condition and day buttons enter one after another. Choosing a condition or a part of the day slides that panel. Sections rise as they enter the viewport. Cards, links, and buttons lift on hover. Pressed controls scale to about 0.97. Reduced motion keeps color and opacity and drops transforms, including the drift.
