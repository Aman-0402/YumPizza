# Agent.md: Yum Pizza

Sample pizza shop website, one of the portfolio demos. React, TypeScript, Vite 8, three.js (no framework), lucide-react, plain CSS in `src/index.css`. No Tailwind. Trattoria look: tomato red, dough cream, cheese yellow, basil green, checked tablecloth edges, Lilita One headings.

## Rules

- **Commit and push to `origin/main` after every change**, without waiting to be asked.
- **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
- Add an entry to "Progress" below with every change, and keep "Still to do" current.
- Keep `noindex`. No real business's name, prices or photos (CC0 or public-domain stand-in photos are allowed, credited in `PHOTOS.md`), no invented reviews or ratings. No online payment.
- This repository is public: no lead data, no secrets.
- Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
- Content width is 1450px (`.wrap` in `src/index.css`), chosen by the owner. Phones matter most: check every change at 390px.
- The footer ends with the domain line: "On a real site you buy your own domain, in your own name and with your own ID, for the years you choose. The domain, its renewals and any legal matter about it are yours, not ours." (same meaning as `DOMAIN_NOTE` in the freelancer repo's `src/content/packages.ts`; owner's words, 2026-12-31). Keep it in the footer of every page and in any new demo built from this one.

## Commands

`npm run dev` (:5194), `npm test`, `npm run check`, `npm run build`. To preview the build: `npx vite preview --base /YumPizza/` (in Git Bash put `MSYS_NO_PATHCONV=1` first). A push to `main` deploys through `.github/workflows/pages.yml`.

## Map

| File | What |
|---|---|
| `src/site.ts` | Content: place, sizes, crusts, sauces, cheeses, toppings (each with a note), 16 house pizzas, delivery fee and times |
| `src/dishes.ts` | The whole menu as one list of dishes (15 pizzas built from `site.ts`, plus starters, pasta, desserts, drinks, combos): ingredients, allergens, spice, picture, "goes with"; `search()` finds by name or ingredient |
| `src/logic.js` | Price (a half topping costs half), shareable address, party planner, opening hours, WhatsApp messages (tests in `test/`) |
| `src/shared.tsx` | The basket, kept in localStorage `yum-order` |
| `src/pizza/build.ts` | The pizza from code: textures, crusts, sauce, cheese, toppings, wooden peel |
| `src/pizza/view.ts` | Renderer, assembly, drag to turn, the pulled slice and cheese strings |
| `src/pizza/stills.ts` | Dev only: draws the house pizzas for `public/photos/*.webp` |
| `src/pizza/film.ts` | Dev only: the opening film (dough tossed, sauced, topped, baked in a wood oven), saved frame by frame into `public/intro.mp4` |
| `src/PizzaStage.tsx` | Picture or live 3D |
| `src/Header.tsx` | Top bar; below 900px the pages sit in a panel behind one button |
| `src/Home.tsx`, `Builder.tsx`, `Menu.tsx`, `Order.tsx`, `Pages.tsx` | Home (search, kinds of food, a photo of the fire); pizza builder; menu (search box, kind chips, veg and spicy filters, cards, a dialog per dish; `?q=` `?c=` `?d=` in the address); basket; gallery, about, contact |
| `src/Intro.tsx` | Plays the film once per visit; a drawn pizza if it cannot play; `?intro` replays it |

Each page is its own HTML file (`data-page` picks what to show). Phones see rendered pictures and load three.js only after a change, "Pull a slice" or "Turn it in 3D". After changing how a pizza looks or a house pizza, re-draw the pictures.

To remake the film: in the dev server call `const f = mountFilm(720, 2)` from `src/pizza/film.ts`, save `f.frame(i / 30)` for each frame up to `LENGTH`, then encode with ffmpeg as H.264 (`-crf 29 -x264-params aq-mode=3:aq-strength=1.2 -pix_fmt yuv420p -movflags +faststart -an`, BT.709). Its last frame should match the pizza on the home page.

## Progress

- 2026-12-22: menu page laid out in two columns: a sticky filter panel on the left (search, kind of food with counts, pizza size, veg and spicy only, clear) and the dishes on the right; on phones the filters sit above the dishes with the kinds in one scrolling row.
- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-22: menu upgrade: 28 dishes with a search box, kind filters and a dialog per dish that lists the ingredients, allergens and spice; eight more house pizzas drawn in 3D; real CC0 photos (`r-*.webp`) for starters, pasta, desserts, drinks, combos and five pizzas; home page gets a search box, kind tiles and a photo of the oven fire.
- 2026-12-22: first version: opening film, home, 3D builder with half and half, menu and basket, gallery, about, contact.

## Still to do

- A real shop's name, phone, address, FSSAI licence number, prices and its own photos before use.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
