See [AGENTS.md](./AGENTS.md) for full integration instructions.

Quick summary: this repo is a single self-contained `WeddingInvite` React
component for **Next.js**. Copy the folder into `components/`, then
`import WeddingInvite from '@/components/WeddingInvite'` and render it. It is a
Client Component, SSR-safe, with the eucalyptus image and Brittany Signature font
embedded as data URIs (no `public/` assets needed). Browser edits persist to
`localStorage` per-device — for a guest-facing page pass text via props and set
`editable={false}`.
