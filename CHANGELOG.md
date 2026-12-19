# Changelog

All notable changes to Glazewright Cone Chart are recorded here. Version numbers follow the
`version` field in `package.json`.

## 1.0.0 — current

Build `FUS2612191139PMIW`

### Added

- **"What's new" note on the home page** — a short release note under the hero, built from the
  existing design tokens (accent thread, letterspaced kicker, body copy). It names the current
  build reference `FUS2612191139PMIW` and points at this file.
- Glaze recipe cards (Iron Tenmoku, Satin White, Celadon Green, Speckled Oatmeal) with a shared
  batch-weight field that rescales every material's gram amount live, keeps the last valid amounts
  on an empty, zero or negative weight, and resets to 1000 g.
- Test-tile swatch wall grouped into Oxidation and Reduction, each tile tagged with its firing
  defects (Crawling, Pinholing, Crazing, Blistering) and carrying an accessible label naming title,
  atmosphere and defects.
- `/cones` kiln cone temperature chart covering cone 022 through cone 10, with a °F / °C toggle and
  an approximate-values note.

### Changed

- Upgraded the client router to `react-router-dom` 7.18.5 (with `react-router` 7.18.5) to pick up
  the published security fix. The routing API in use did not change.

### Notes

- No backend, no database, no login. All recipe, cone and test-tile data is bundled in
  `src/data/*.js`; the app makes no network requests at runtime and every asset (including fonts)
  is served from the same origin.
