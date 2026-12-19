# Using Glazewright Cone Chart

Two pages, linked from the header on every screen: **Home** (`/`) and **Cones** (`/cones`). The
current page's link is underlined in vermilion and marked for screen readers.

## Home — glaze recipes and test tiles

### What's new note

Directly under the hero, a short **What's new** note names the current build,
`FUS2612191139PMIW`, and points at `CHANGELOG.md` for the full release entry. It is read-only text
— nothing to click, nothing to fill in — and it sits above the recipe cards so it is the first
thing you see after the hero.

### Batch weight

The shared **Batch weight in grams** field sits at the top of the page and starts at `1000`.
Every recipe card below reads from it.

- Type a new weight (for example `500`) and each material's **Grams** column updates immediately —
  every percentage is unchanged, only the gram amounts move.
- Gram amounts are shown to one decimal place, with thousands separators (`1,000.0 g`).
- If you enter `0`, a negative number, or clear the field, the cards keep the last valid amounts
  and an inline message appears at the field: *"A positive batch weight is required — the cards
  below keep the last valid batch."* The field is marked invalid for assistive tech.
- **Reset to 1000 g** puts the field back to `1000` and restores the default amounts.

The batch weight is session state only: it is not saved between visits.

### Recipe cards

Four seeded recipes: **Iron Tenmoku** (cone 10, reduction), **Satin White** (cone 6, oxidation),
**Celadon Green** (cone 9, reduction) and **Speckled Oatmeal** (cone 6, oxidation).

Each card shows:

- a kicker naming the cone and the firing atmosphere,
- the recipe name,
- a table of materials with **Batch %** and **Grams**, and a **Total** row (100 % = the batch
  weight),
- a short mixing note in italics.

Recipes are read-only reference data — there is no add, edit or delete.

### Test-tile swatch wall

Below the recipes, the swatch gallery lists the studio's test tiles in two labelled groups:

- **Oxidation** — Oatmeal Speckle, Chalk White, Copper Matte, Thin Tenmoku
- **Reduction** — Celadon Pool, Chun Blue, Shino Blush, Iron Rust

Each tile is a drawn SVG sample of the glaze in its fired colour, with small marks for the defects
it came out with (cracks for crawling, dots for pinholing, fine lines for crazing, rings for
blistering). Under the swatch are the tile title and its defect tags — for example *Crawling* or
*Pinholing*.

Every swatch carries an accessible label of the form
`Chalk White, fired in Oxidation atmosphere, defects: Crawling`, so a screen reader gets the title,
the atmosphere and the defects in one pass.

## Cones — kiln cone temperature chart

`/cones` lists every pyrometric cone from **022** (coolest) to **10** (hottest) — 32 rows.

- The °F / °C toggle sits at the top right of the page heading. The active unit is filled in
  vermilion and marked `aria-pressed`; a status line under the note reads
  *"Showing every cone in degrees Fahrenheit"* (or Celsius).
- Switching units rewrites every row: cone 022 reads `1,041 °F` in Fahrenheit and `561 °C` in
  Celsius; cone 10 reads `2,381 °F` and `1,305 °C`. Switching back lands on the original values.
- The thin bar beside each temperature shows where that cone sits in the chart's heat range.
- A note above the table states that cone temperatures are approximate and vary by kiln, load and
  firing schedule.
- Below the table, a short **Reading the chart** section explains the low-fire, mid-range and
  high-fire ranges and why cone 1 is hotter than cone 01.

## Keyboard and accessibility

- Tab order starts with a **Skip to content** link to the main region.
- The header links, the batch-weight field, the reset button and the unit toggle are all reachable
  by keyboard with a visible focus ring.
- The batch-weight error is announced through `role="alert"`; the active cone unit is announced
  through the toggle's pressed state and the `role="status"` line.
- Motion (the hero word reveal, the studio marquee, the link underline) is disabled under
  `prefers-reduced-motion: reduce`.

## Not included

There is no login or account, no saving of recipes or tiles, no persistence of the batch weight or
the chosen temperature unit between visits, and no firing schedules, ramp rates or hold times.
