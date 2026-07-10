# WeddingInvite — runnable demo

A minimal Next.js app that renders the `WeddingInvite` component so you can try it
in the browser before integrating it into your own project.

## Run it

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**.

You should see the eucalyptus invite. Things to try:
- Click any text line and type to edit it.
- Click the ⚙ button (bottom-right) to open the Tweaks panel — change fonts and
  sizes.
- Hover a text line and drag the ⬌ handle to reposition it.
- Reload the page: your edits persist (they're saved in this browser's
  `localStorage`).

> This demo imports the component from the repo root (`import WeddingInvite from
> '../..'`). In your own app you'd copy the component into e.g.
> `components/WeddingInvite/` and import it from there. See the top-level
> `AGENTS.md` / `README.md` for full integration notes.
