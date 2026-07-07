# AGENTS.md

## Project Overview

A **root index** (`index.html`) automatically linking to all subfolder projects. See each subfolder's `AGENTS.md` for project-specific details.

Subprojects:
- **brew-calc/** — Brew Recipe Calculator (see `brew-calc/AGENTS.md`)

## Stack

- **Frontend:** Pure HTML + CSS + JavaScript (per-project static files)
- **Build tools:** None — served directly from the filesystem
- **Server:** None — static files, no backend
- **Hosting:** GitHub Pages (deploy from repo root)

## Project Structure

```
/workspace/
├── index.html          # Root project index — links to all subfolder projects
├── AGENTS.md           # This file — root project info and agent notes
└── brew-calc/
    ├── index.html
    ├── test-ibu.js
    └── AGENTS.md       # Brew-calc-specific project info
```

## Agents: Keep these files updated

When you add features, restructure files, or change anything meaningful, **update the relevant AGENTS.md** files to keep them accurate for the next agent (or human) working here.