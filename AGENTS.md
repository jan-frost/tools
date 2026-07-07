# AGENTS.md

## Project Overview

A **Brew Recipe Calculator** — a single-page web app for formulating homebrew beer recipes. It calculates Original Gravity (OG) from malt/volume/efficiency, and IBU (International Bitterness Units) from hop additions using the Tinseth formula with boil and whirlpool support.

## Stack

- **Frontend:** Vanilla HTML + CSS + JavaScript (single file: `brew-calc/index.html`)
- **Build tools:** None — served directly from the filesystem
- **Server:** None — static file, no backend
- **Hosting:** GitHub Pages (deploy from `/brew-calc` folder)

## Project Structure

```
/workspace/
├── AGENTS.md           # This file — project info and agent notes
└── brew-calc/
    ├── index.html      # Main app (UI + logic)
    └── test-ibu.js     # Standalone IBU formula verification script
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

## Key Formulas

- **OG:** `1 + (0.3 × M(kg) × eff) / V(L)`
- **IBU (Tinseth):** `(AA/100 × hops(g) × U × 1000) / V(L)`
- **Utilisation (U):** `1.65 × 0.000125^(OG−1) × (1 − e^(−0.04 × t)) / 4.15`
- **Whirlpool factors:** 90°C × 0.5, 80°C × 0.25, 70°C × 0.1

## Agents: Keep this file updated

When you add features, restructure files, or change anything meaningful about the project, **update this AGENTS.md** to keep it accurate for the next agent (or human) working here.