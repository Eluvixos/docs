# Eluvix Docs Design System (`docs.eluvix.com`)

Inherits the Broadcast Teletext Magazine palette, monospace font stack, square corners, and zero-glow rules from [`../DESIGN.md`](../DESIGN.md). This document defines the **P500 ELUVIX DOCS Read-register** used across documentation pages.

## Header & Shell (`src/components/DocsShell.tsx`)

- **Top bar:** Sticky `#0808f4` header (`h-14`) with `border-b-2 border-[#000000]`.
- **Brand slot:** Accepts a `brandLink` ReactNode prop so `scripts/build-bundle.sh` can embed the docs shell directly inside `eluvix.com/docs` without coupling to a hardcoded logo or link. Standalone default renders `P500` (`#f3f2f2`) + `ELUVIX DOCS` (`#f7f715`).
- **Back link:** `#000000` button with `#00e5ff` text (swaps to `#000000` on `#f7f715` on hover) linking back to `https://eluvix.com`.
- **Skip link:** Hidden until focused; `#000000` text on `#f7f715` (`SKIP TO CONTENT`).
- **Desktop sidebar:** Sticky `w-72` column (`border-r-2 border-[#3a3a3a]`, `#000000` background).
- **Mobile drawer (`#e2-docs-drawer`):** Full-height `role="dialog" aria-modal="true"` panel (`border-r-2 border-[#f7f715]`, header labeled `P500 Index`) with `Tab` / `Shift+Tab` focus trap, `Escape` close, and focus restoration to the triggering control. Closes automatically on link click.

## Read-Register Prose (`src/app/globals.css`)

- **Measure:** `max-width: 72ch` on both `.mdx-content` and the `<main>` inner container.
- **Line height:** `1.72` with `font-variant-numeric: tabular-nums`.
- **Hierarchy:**
  - `h1` (`1.85rem`, `900`) and `h2` (`1.35rem`, `800`): `#f7f715` (with `2px solid #f7f715` bottom rule on `h1`).
  - `h3` (`1.1rem`, `700`): `#00e5ff`.
  - Body paragraphs and lists (`ul` uses `list-style: square`): `#f3f2f2`.
  - Links: `#00e5ff` underlined (`text-underline-offset: 3px`), inverting to `#000000` on `#00e5ff` on hover.
- **Code & tables:**
  - Inline `code`: `#00e5ff` on `#090909` with `1px solid #3a3a3a`, square corners.
  - Fenced `pre`: `#090909` with `2px solid #3a3a3a`, inner `code` uses `#f3f2f2`.
  - Tables: `2px solid #3a3a3a` cell borders; `th` uses `#0808f4` background with `#ffffff` text.
- **Focus & selection:** `:focus-visible` outline is `2px solid #f7f715` (`offset: 2px`); `::selection` is `#000000` on `#f7f715`.
