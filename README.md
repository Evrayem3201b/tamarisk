# Tamarisk Steakhouse

A showcase website built with TanStack Start. No database and no backend.

## Run it

    npm install
    npm run dev        # http://localhost:3000
    npm run build

`src/routeTree.gen.ts` is generated the first time you run `dev` or `build`.

## Where things live

- `src/data/site.ts`    address, phone, email, hours (placeholders: replace them)
- `src/data/menu.ts`    every dish, price and dietary tag
- `src/data/booking.ts` time slots, seating options, availability rule
- `public/images/hero.jpg`  your hero photograph (portrait, about 1000 x 1250)

## Notes

- Reservations are saved in the visitor's browser (localStorage) so the flow is testable.
  A few time slots are always shown as full, by design.
- The inquiry form shows a confirmation but sends nothing yet. Connect it to email or WhatsApp when ready.
- Fonts (Newsreader, Source Sans 3) load from Google Fonts. Self-host them if you prefer.
