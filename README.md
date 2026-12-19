# Glazewright Cone Chart — complete Vite recipe knowledge base example app

Want to run your own knowledge base app without paying for SaaS? **Glazewright Cone Chart** is a free, Apache-2.0-licensed Vite project that you can clone and self-host today. Glazewright Cone Chart is a tiny static React + Vite web app for studio potters. Every Glazewright Cone Chart feature — every screen, every seed record — is here. [Open Glazewright Cone Chart on cenius.ai](https://cenius.ai/marketplace/p/glazewright-cone-chart?ref=gh&utm_campaign=glazewright-cone-chart-vite) to modify it without writing code.


[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE) ![Stack](https://img.shields.io/badge/Stack-Vite-3b82f6) [![Built with cenius.ai](https://img.shields.io/badge/Built%20with-cenius.ai-8b5cf6)](https://cenius.ai)

[![Open in cenius.ai](https://img.shields.io/badge/▶%20Open%20%26%20edit%20in-cenius.ai-8b5cf6?style=for-the-badge)](https://cenius.ai/marketplace/p/glazewright-cone-chart?ref=gh&utm_campaign=glazewright-cone-chart-vite)

> **▶ [Open & edit in cenius.ai](https://cenius.ai/marketplace/p/glazewright-cone-chart?ref=gh&utm_campaign=glazewright-cone-chart-vite)** — one click to an editable workspace: describe changes in plain English, get an instant preview, one-click deploy and host. Modifications made on the platform come with full rebrand & relicense rights.

_Local clone? See [Quick start](#quick-start) below. cenius.ai is the zero-setup path._

## Demo

![Glazewright Cone Chart demo — recipe knowledge base app built with Vite](.github/media/hero.gif)

▶ **[Watch the full demo video](https://cenius.ai/marketplace/p/glazewright-cone-chart?ref=gh&utm_campaign=glazewright-cone-chart-vite)** — the complete walkthrough, playing on the project's cenius.ai page · [MP4 file](.github/media/demo.mp4)

## Screenshots

<img src=".github/media/shot-1.png" width="32%" alt="Glazewright Cone Chart knowledge base app screenshot 1"/> <img src=".github/media/shot-2.png" width="32%" alt="Glazewright Cone Chart knowledge base app screenshot 2"/> <img src=".github/media/shot-3.png" width="32%" alt="Glazewright Cone Chart knowledge base app screenshot 3"/>

## Usage guide

Two pages, linked from the header on every screen: **Home** (`/`) and **Cones** (`/cones`). The
current page's link is underlined in vermilion and marked for screen readers.

### Home — glaze recipes and test tiles

#### What's new note

Directly under the hero, a short **What's new** note names the current build,
`FUS2612191139PMIW`, and points at `CHANGELOG.md` for the full release entry. It is read-only text
— nothing to click, nothing to fill in — and it sits above the recipe cards so it is the first
thing you see after the hero.

#### Batch weight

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

#### Recipe cards

Four seeded recipes: **Iron Tenmoku** (cone 10, reduction), **Satin White** (cone 6, oxidation),
**Celadon Green** (cone 9, reduction) and **Speckled Oatmeal** (cone 6, oxidation).

Each card shows:

_Full guide: [`USAGE.md`](USAGE.md)_

## Features

- Glaze recipe cards with live batch-weight scaling
- Kiln cone temperature reference chart
- Test-tile swatch gallery grouped by atmosphere
- Two-route static navigation shell

## Quick start

```bash
./install.sh   # installs dependencies + seeds demo data
```

See [`INSTALL.md`](INSTALL.md) for full setup and usage instructions.

## Architecture

The repository contains 52 files of Vite source, organised under `public/`, `scripts/`, `src/`, `tests/`. Dependency management and data seeding are both handled by `./install.sh` — run it once, then start the server. Installation walkthrough: [`INSTALL.md`](INSTALL.md).

## FAQ

### What does it take to self-host Glazewright Cone Chart?

Grab the repo and run `./install.sh` — it handles packages and seed data in one go. After that, [`INSTALL.md`](INSTALL.md) walks you through starting the server. No external accounts required.

### Can I build a business on Glazewright Cone Chart?

It is. Apache-2.0 licensing means you can build a product on it, sell it, or use it inside a company with no fees. Details: [LICENSE](LICENSE).

### Can non-developers customise Glazewright Cone Chart?

Open it on [cenius.ai](https://cenius.ai/marketplace/p/glazewright-cone-chart?ref=gh&utm_campaign=glazewright-cone-chart-vite) and describe the changes you want in plain English — the platform modifies the app and gives you a new, downloadable build.

### How is Glazewright Cone Chart built technically?

Powered by Vite. This repo is the real thing — full source, seed data, and all — ready to clone and start up. Highlights include two-route static navigation shell.

### How do I customise Glazewright Cone Chart's branding?

Yes — and the easiest way is [remixing it on cenius.ai](https://cenius.ai/marketplace/p/glazewright-cone-chart?ref=gh&utm_campaign=glazewright-cone-chart-vite): modifications made on the platform come with full rebrand and relicense rights over your derivative.

## License & rebranding

Released under the [Apache License 2.0](LICENSE) (© 2026 Cenius AI) — free for personal and commercial use. The Cenius name/logo are trademarks (see NOTICE).

**Need a customized version?** [Remix this app on cenius.ai](https://cenius.ai/marketplace/p/glazewright-cone-chart?ref=gh&utm_campaign=glazewright-cone-chart-vite) — modifications made on the platform come with **full rebrand & relicense rights** over your derivative.

## Built with cenius.ai

This entire application — code, design, seeded demo data — was generated on **[cenius.ai](https://cenius.ai)** from a plain-English description.

- 🚀 [Build your own app on cenius.ai](https://cenius.ai)
- 🎛️ [Remix Glazewright Cone Chart on the marketplace](https://cenius.ai/marketplace/p/glazewright-cone-chart?ref=gh&utm_campaign=glazewright-cone-chart-vite) — open it in a workspace, prompt for changes, and ship your own version.

More open-source apps: [the Cenius-ai catalog](https://github.com/Cenius-ai) · [showcase index](https://github.com/Cenius-ai/showcase)
