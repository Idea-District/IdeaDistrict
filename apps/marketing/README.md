# Idea District: marketing site

A static Next.js 16 site for Idea District. The client's words (from their Framer draft) are used word
for word; the pictures are the product's own cozy hexagon-tile scenes, live in 3D where the device can
take it and as crisp SVG stills everywhere else.

## Run it

```sh
pnpm install
pnpm dev          # http://localhost:3200
pnpm typecheck && pnpm lint && pnpm build
pnpm start        # serves the build on :3200
```

Settings (see `.env.example`):

- `NEXT_PUBLIC_APP_URL`: where every "start" button goes (Create your ID, Build your ID, Enter the
  experience, Step inside Idea District, Explore your District, Come into the District, Experience the
  full journey). Default `http://localhost:3100` until the live product address is known.
- `NEXT_PUBLIC_SITE_URL`: this site's public address, for the sitemap, robots and link previews.

## Where the words live

`src/content/`, one typed file per page (`home.ts`, `philosophy.ts`, `what-is-id.ts`, `founders.ts`,
`how-it-works.ts`, `investors.ts`, `about.ts`) plus `site.ts` for the nav and footer. Change words there;
layout lives in `src/app/*/page.tsx` and `src/components/`.

**Our additions** (not the client's copy) are all in `src/content/additions.ts`: page titles and
descriptions (built from each page's own heading and sub line), alt text and screen-reader labels,
the short captions under live scenes, and the placeholder Privacy Policy / Help Centre / 404 text.

## How the pictures work

- `src/scenes/board.ts`: the boards (District, Cafe, islands) from fixed numbers, same every visit.
- `src/components/HexMap.tsx`: flat SVG stills drawn from those boards. Shown first, and instead of 3D
  for reduced motion, no WebGL, screens under 640px, slow devices, or `?still` in the address.
- `src/components/Stage.tsx`: wraps a picture. Loads the 3D code (`src/scenes/SceneCanvas.tsx`) only
  when it is the most visible Stage on screen; at most one canvas is live at a time. Drag to turn with
  a mouse; the wheel and touch always scroll the page.
- `src/scenes/*.tsx`: the 3D scenes, copied from `idea-district-app/apps/web/src/features/*/cozy/`
  with the API and React contexts replaced by props and made-up sample data (`src/scenes/sample.ts`,
  a fictional founder).
- `src/components/Pixels.tsx`: the brand's stepped pixel edge and loose squares; `Band.tsx`: the
  scrolling band.

## Fonts

Avenir Next (installed on Apple devices) then Nunito Sans (SIL OFL, `src/fonts/`, latin subset). The
licensed brand faces (Avenir Next, Grift) are not included: see `src/app/fonts.ts` for the one place to
add them.

## Left to do

- Live product address for the buttons (`NEXT_PUBLIC_APP_URL`) and this site's address.
- Licensed font files, if the brand faces should load everywhere.
- Real Privacy Policy and Help Centre text.
- A designed preview image (the current one is generated in `src/app/opengraph-image.tsx`).
