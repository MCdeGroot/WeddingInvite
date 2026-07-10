# WeddingInvite — self-contained Next.js component

A drop-in wedding-invite hero: eucalyptus background, transparent navbar with an
"M&M" logo, and three text lines (names, tagline, date). The eucalyptus artwork
and the Brittany Signature font are **embedded as data URIs**, so you don't need
to copy anything into `public/`.

## Install

1. Copy the whole `WeddingInvite/` folder into your project (e.g.
   `components/WeddingInvite/`).
2. Import and render it in any page or component:

```jsx
// app/page.jsx  (App Router)  — or  pages/index.jsx  (Pages Router)
import WeddingInvite from '@/components/WeddingInvite';

export default function Page() {
  return <WeddingInvite />;
}
```

That's it. No CSS import, no `_document`/`layout` edits, no `public/` files.

> The component is a Client Component (`'use client'`) because it uses browser
> APIs (drag, `localStorage`). You can render it from a Server Component page
> as shown above — Next.js handles the boundary automatically.

## Props (all optional)

| Prop      | Default              | Purpose                                            |
|-----------|----------------------|----------------------------------------------------|
| `names`   | `"Mathijs & Maaike"` | Big script line                                    |
| `tagline` | `"Wij gaan trouwen"` | Line 1                                             |
| `date`    | `"27.08.2026"`       | Line 2                                             |
| `links`   | RSVP / Programma / Details | Nav items: `[{ href, label }, ...]`          |
| `editable`| `true`               | Show drag handles + Tweaks panel. Set `false` for a locked, guest-facing page. |

```jsx
<WeddingInvite
  names="Anna & Tom"
  tagline="Save the date"
  date="12.09.2027"
  links={[{ href: '#rsvp', label: 'RSVP' }, { href: '#info', label: 'Info' }]}
  editable={false}
/>
```

## IMPORTANT: how customizations are stored

When `editable` is on, edits made in the browser — typed text, font/size choices
in the Tweaks panel, and dragged positions — are saved to **that visitor's own
`localStorage`**. They are **per-browser and per-device**: they will *not* appear
for your guests, and they don't sync between your phone and laptop.

For the real, guest-facing page you have two clean options:

1. **Pass final text via props and lock it:** set `names` / `tagline` / `date`
   and `editable={false}`. Guests then see exactly those values with no editing UI.
2. **Bake in font/position choices too:** these aren't props yet. If you settle
   on specific fonts, sizes, or dragged positions, tell the person who set this
   up (or edit `DEFAULT_TWEAKS` in `index.jsx` and the `defaultPos` values in
   `index.jsx`) so they become the permanent defaults for everyone.

## Fonts

- **Brittany Signature** is embedded (data URI) — always available offline.
- The other four fonts (Cormorant Garamond, Montserrat, Pinyon Script,
  Sacramento, Alex Brush) load from Google Fonts via a `<link>` the component
  renders itself. If you prefer Next.js's `next/font/google`, you can remove the
  three `<link>` tags in `index.jsx` and wire the fonts up in your `layout`.

## Files

```
WeddingInvite/
  index.jsx               main component ('use client')
  Navbar.jsx
  DraggableBox.jsx        pointer-drag + localStorage position
  EditableText.jsx        click-to-edit + localStorage text
  TweaksPanel.jsx         font pickers + size sliders
  useLocalStorageState.js SSR-safe persisted state hook
  fonts.js                font stacks + option lists
  styles.js               scoped CSS (rendered in a <style> tag)
  assets.js               embedded eucalyptus PNG + Brittany font (data URIs)
```
