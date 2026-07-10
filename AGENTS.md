# AGENTS.md — instructions for coding assistants

This repository is a **single, self-contained React component** (`WeddingInvite`)
intended to be dropped into a **Next.js** project (App Router or Pages Router).
There is no application shell, build step, or server here — just the component
source. Read this before integrating it.

## What it is

A wedding-invite hero section: eucalyptus background, a transparent navbar with a
round "M&M" logo, and three text lines (names, tagline, date). The eucalyptus
image **and** the "Brittany Signature" font are embedded as data URIs in
`assets.js`, so nothing needs to be copied into `public/`.

## How to integrate it

1. Copy the whole folder into the target project, e.g. `components/WeddingInvite/`.
2. Import and render it from any page:

   ```jsx
   import WeddingInvite from '@/components/WeddingInvite';

   export default function Page() {
     return <WeddingInvite />;
   }
   ```

That's all — **no** global CSS import, **no** `layout`/`_document` edits, **no**
`public/` assets are required.

## Hard constraints — do not "fix" these without reason

- **It is a Client Component** (`'use client'` in `index.jsx`) because it uses
  `localStorage`, pointer drag, and `contentEditable`. Render it from a Server
  Component page; do not remove the directive.
- **SSR-safe by design.** `localStorage` is only read inside `useEffect` (after
  mount), never during render, so server and first client render match. If you
  refactor, preserve this or you will introduce hydration mismatches.
- **Styles are injected via a `<style>` tag** in `index.jsx` (see `styles.js`)
  rather than a `.css` import, because Next.js forbids importing global CSS from
  arbitrary components. Keep it this way unless you convert to CSS Modules.
- **Assets are data URIs** in `assets.js` (~340 KB). Do not delete them expecting
  files in `public/` — there are none.

## Editing / persistence model (important)

When `editable` is true (default), edits made in the browser — typed text, font &
size choices in the Tweaks panel, and dragged positions — are saved to **that
visitor's own `localStorage`**. They are **per-browser, per-device** and will
**not** appear for other visitors.

For a real, guest-facing page:
- Pass final text via props and set `editable={false}` to hide the editing UI.
- To bake in specific fonts / sizes / positions for everyone, edit
  `DEFAULT_TWEAKS` and the `defaultPos` values in `index.jsx`.

## Props

| Prop       | Default              | Purpose                                   |
|------------|----------------------|-------------------------------------------|
| `names`    | `"Mathijs & Maaike"` | Big script line                           |
| `tagline`  | `"Wij gaan trouwen"` | Line 1                                     |
| `date`     | `"27.08.2026"`       | Line 2                                     |
| `links`    | RSVP / Programma / Details | Nav items: `[{ href, label }, ...]`  |
| `editable` | `true`               | Show drag handles + Tweaks panel; `false` locks it |

## Fonts

- **Brittany Signature** is embedded (offline-safe).
- The other fonts load from Google Fonts via `<link>` tags the component renders.
  To use `next/font/google` instead, remove those `<link>`s in `index.jsx` and
  wire the fonts in your `layout`.

## Files

```
index.jsx                main component ('use client')
Navbar.jsx               transparent nav + M&M logo
DraggableBox.jsx         pointer drag + persisted position
EditableText.jsx         click-to-edit + persisted text
TweaksPanel.jsx          font pickers + size sliders
useLocalStorageState.js  SSR-safe persisted-state hook
fonts.js                 font stacks + option lists
styles.js                scoped CSS string
assets.js                embedded eucalyptus PNG + Brittany font (data URIs)
```
