# myzone.web

Website of MyZone (Next.js). Design: `docs/superpowers/specs/2026-04-18-myzone-website-design.md`.

`npm install`, `npm run dev` (http://localhost:3000), `npm run build`. Environment: `.env.example`.

- Live at [myzonegym.cz](https://myzonegym.cz). Czech and English switch in the page; both texts are in `lib/i18n/dictionary.ts`.
- Booking buttons open the Reservine widget: `lib/reservine.ts` names the instance and branch, `app/layout.tsx` pins the script version.
- The site has moved on from the design: the widget replaced the discount form, whose mail route `/api/contact` is still there but unused, and a sitemap and robots rules were added.
