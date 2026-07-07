# Brew Recipe Calculator

A single-page web app for formulating homebrew beer recipes. It calculates Original Gravity (OG) from malt/volume/efficiency, and IBU (International Bitterness Units) from hop additions using the Tinseth formula with boil and whirlpool support.

## Stack

- **Frontend:** Vanilla HTML + CSS + JavaScript (single file: `index.html`)
- **Build tools:** None — served directly from the filesystem
- **Server:** None — static file, no backend
- **Hosting:** GitHub Pages (serve from `/brew-calc/` folder)

## Project Structure

```
brew-calc/
├── index.html      # Main app (UI + logic)
├── test-ibu.js     # Standalone IBU formula verification script
└── AGENTS.md       # This file — brew-calc-specific project info
```

## Mobile Responsiveness

Two breakpoints via media queries:
- **≤600px** — reduced padding, 2-column hop grid (45% min-width), bigger touch targets, full-width buttons
- **≤400px** — single-column layout (100% min-width), smaller thumb (24px), tighter padding

Touch-friendly:
- Slider thumb: 28px (28px min-height, taps are >= 38px for del buttons, 44px min-height for primary buttons)
- Full-width "+ Add Hop Addition" button for easy thumb tapping

## Slider Ranges & Precisions

| Slider | Min | Max | Step | Precision
|--------|-----|-----|------|----------
| Volume | 0.5 L | 50 L | 0.1 L | 0.1
| Malt | 100 g | 8000 g | 10 g | 1 g
| OG | 1.010 | 1.150 | 0.001 | 0.001
| Hop AA% | 0.5% | 20% | 0.5% | 0.5%
| Hop Weight | 0 g | 100 g | 0.5 g | 0.1 g
| Hop Time | 0 min | 120 min | 1 min | 1 min
| Total IBU | 0 | 120 | 0.5 | 0.1

## Key Features

- **OG calculation** from malt weight, volume, and fixed 75% efficiency
- **IBU calculation** using the Tinseth formula for boil and whirlpool additions
- **Total IBU slider** that scales all hop weights proportionally
- **Persistent state** via `localStorage` — recipe is saved/restored across page refreshes
- **Mobile responsive** with breakpoints at 600px and 400px

## Key Formulas

- **OG:** `1 + (0.3 × M(kg) × eff) / V(L)`
- **IBU (Tinseth):** `(AA/100 × hops(g) × U × 1000) / V(L)`
- **Utilisation (U):** `1.65 × 0.000125^(OG−1) × (1 − e^(−0.04 × t)) / 4.15`
- **Whirlpool factors:** 90°C × 0.5, 80°C × 0.25, 70°C × 0.1

## Architecture Notes

- Hop sliders (AA%, weight, time) use **targeted DOM updates** to avoid tearing mid-drag — only the affected display values and IBU contribution are updated without re-rendering the whole hop row.
- `renderHops()` is only called for structural changes (add/delete hop, change type).
- State is auto-saved to `localStorage` under key `brew-calc-state` on every mutation.
- State is loaded on page init; if no saved state exists, one default hop (5% AA, 0g, 60min) is added.

## Agents: Keep this file updated

When you add features, restructure files, or change anything meaningful about the project, **update this AGENTS.md** to keep it accurate for the next agent (or human) working here.