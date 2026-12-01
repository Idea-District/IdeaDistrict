# Idea District marketing site: review and build plan

Planned 2026-12-01. The words on the site are the client's (see `CONTENT.md`); this plan is about
presenting them better than the Framer draft does.

## 1. What the Framer draft gets right

- The brand is recognisable: Persimmon, Matte Black, Dry Beige, Forest Green, the stepped pixel-block edges, the scrolling band.
- The copy is calm and clear, and the seven-page structure matches how people will ask about the product.

## 2. Where it falls short (what "better" means here)

1. **It never shows the product.** Every picture is a black-and-white photo of concrete buildings. A visitor
   reads about a Cafe, a District, a toolkit, and never sees one. We have built those places. Show them, live.
2. **The buttons go nowhere.** "Create your ID", "Build your ID", Privacy Policy and Help Centre have no link.
3. **It looks unfinished to Google and in shared links.** The page title is "My Framer Site", there is no
   description or preview image, and a "Made in Framer" badge sits on every page.
4. **Template leftovers.** The Investors page shows "Project 1 … Project 6" from the Framer template.
5. **Hard-to-read text.** Beige headings sit on mid-grey concrete photos ("A toolkit for the journey of building").
6. **Hidden content.** On "What is ID?" three of the four descriptions only appear on hover, so phone and
   keyboard users may never see them.
7. **Six thin pages, one idea each.** Each page is about 100 words with nothing to do on it. Visitors get no
   reason to stay.

## 3. The idea: walk into the District

The site's pictures are the product itself: the cozy hexagon-tile District, the little Cafe, the islands of
other founders. They are live 3D scenes you can turn, in the brand's own colours, framed by the brand's
pixel-block edges. Where the Framer draft has a stock photo, we have the real place the sentence is about.

Everything else stays the client's: the same seven pages, the same copy, the same order of sections.

## 4. Ground rules

- **Content:** use `CONTENT.md` word for word. Do not remove, shorten or reword. Our few additions are listed
  at the bottom of that file; keep each in one obvious place (`src/content/additions.ts`).
- **All copy lives in `src/content/`** as typed data, one file per page, so the client can edit words without
  touching layout.
- **Brand (guidelines v01):** Persimmon `#ff6038`, Matte Black `#191919`, Muted Dust `#7d6f6c`, Dry Beige
  `#ebecdc`, Forest Green `#003d38`. Text on Persimmon is Matte Black. Persimmon text on light backgrounds uses
  `#b83a17`; on dark, `#ff8566`. Copy the token values from
  `../idea-district-app/packages/design-tokens/src/tokens.css`.
- **Type:** the brand faces are Avenir Next (text) and Grift (display). They are licensed, so do not copy font
  files from the Framer site. Use the same stack as the app (`"Avenir Next", "Avenir", Nunito Sans fallback`
  via `next/font/google`), with one clearly marked place to add licensed font files later.
- **Pictures:** do not copy the photos from the Framer site. Every visual is ours: live scenes, SVG drawn from
  the same board data, and CSS pixel blocks.
- **No new downloads** beyond `pnpm install` of the packages in section 5.
- **Read-only:** `../idea-district-app` is the product. Copy from it; never edit it.
- **No git commits, no pushes, no deploys.** No long-running servers left behind.

## 5. Stack

A standalone Next.js app in this folder, matching the product's versions so scene code copies over unchanged:

- `next` 16.4.6, `react` / `react-dom` 19.3.0, TypeScript 5, Tailwind 4 (`@tailwindcss/turbopack`)
- `three` 0.180.0, `@react-three/fiber` 9.3.0, `@react-three/drei` 10.7.6,
  `@react-three/postprocessing` 3.0.4, `postprocessing` 6.37.8
- `eslint` 9 + `eslint-config-next` 16.4.6
- Package manager: pnpm. Dev server on port **3200** (`next dev -p 3200`).
- Read `node_modules/next/dist/docs/` before writing Next code: this Next version is newer than most
  training data (dynamic `params` are promises, `PageProps<"/route">` types, etc.).
- Every page is static. No API, no database, no cookies.

## 6. What to reuse from the product

From `../idea-district-app/apps/web/src/` (copy into `src/scenes/`, trim what a marketing page doesn't need):

| Need | Source |
|---|---|
| Hex board, tiles, woods, fields, ponds, clouds | `features/district/cozy/board.ts`, `Countryside.tsx` |
| Board lighting and skies | `features/district/cozy/CozyWorld.tsx` (`COZY_SKY`, `CozyLights`) |
| Room buildings: workshop, tower, glasshouse, library, trail, privacy hedges | `features/district/cozy/Rooms.tsx` |
| The cozy Cafe (counter, tables, noticeboard, doors) | `features/cafe/cozy/Interior.tsx`, `CozyCafeScene.tsx` |
| Founder islands, lighthouse, bridges, boats, sea | `features/people/cozy/CozyIslands.tsx`, `features/district/cozy/CozySea.tsx` |
| Camera that flies between places | `features/district/scene/Rig.tsx` |
| Glow / vignette / tone mapping | `features/cafe/scene/Effects.tsx` |
| Logo mark | `components/ui/IdMark.tsx` + `brandMark` in `packages/design-tokens/src/index.ts` |
| Canvas textures for signs and chalkboard | `features/cafe/scene/textures.ts`, `useCanvasTexture.ts` |

These files read live data through React context (`useDistrict`, `useScene`, `usePeople`) and API types.
On the marketing site there is no API: replace those with small local props and **made-up sample data**
(a fictional founder; never real names from the product database). Keep the Persimmon ID tower.

## 7. Building blocks

- `Stage`: one WebGL canvas wrapper. Mounts only when near the viewport, stops rendering when off-screen
  or when the tab is hidden, caps pixel ratio, drops effects if the frame rate falls
  (`PerformanceMonitor`), and never traps page scroll (drag to turn; wheel scrolls the page).
  **At most one canvas is live at a time.**
- `HexMap`: a flat SVG picture of the same board, drawn from `board.ts`. It is the picture shown before 3D
  loads, when WebGL is missing, when the visitor prefers reduced motion, and on small or slow phones.
  So every scene has a real, crisp fallback, never an empty box.
- `PixelEdge` / `Pixels`: the brand's stepped pixel-block edge and scattered squares, built in CSS/SVG from
  fixed numbers so they are identical on every visit.
- `Band`: the scrolling "MORE THAN A PROFILE • A LIVING UNDERSTANDING •" band; it holds still under
  `prefers-reduced-motion`.
- `Nav`: logo, six links, "Create your ID". On phones it becomes a menu button with a full-screen sheet.
  Current page marked. Sticky, Matte Black.
- `Footer`: all links from `CONTENT.md`.
- `Cta`: every "start" button ("Create your ID", "Build your ID", "Enter the experience",
  "Step inside Idea District", "Explore your District", "Come into the District",
  "Experience the full journey") goes to the product at `NEXT_PUBLIC_APP_URL`
  (default `http://localhost:3100` until the live address is known). One constant, one place.

## 8. Page by page

Keep each page's sections in the order of `CONTENT.md`.

**Home**
1. Hero: headline, sub and two buttons on Dry Beige at the left; the **live District board** at the right,
   slowly turning, behind a pixel-stepped edge (the draft's signature shape, with our world in place of the
   concrete photo). Caption (addition): drag to look around.
2. Band.
3. Two cards (Forest Green, Persimmon) exactly as in the draft. Under them the four words
   JOURNEY · BUSINESS · NEEDS · CAPABILITIES become four buttons: choosing one flies the board to that room's
   building (trail, workshop, lookout tower, library) and shows its line from "What is ID?".
4. Toolkit: eyebrow, heading and sub on a calm solid background (fixes the unreadable text). Three numbered
   cards, each with its own place: 01 the Cafe, 02 the District, 03 the toolkit. On wide screens one pinned
   `Stage` changes scene as each card scrolls into view; on phones each card shows its `HexMap`-style still.
5. Four steps ENTER / EXPLORE / LEARN / UPDATE: large words on Persimmon pixel shapes as in the draft, each
   step lighting up as it scrolls in. "See the full journey".
6. Closing: "Come in. Make yourself at home." with the Cafe at dusk, lights on, and "Create your ID".

**Our Philosophy**: big statement, the quote as a full-width pull quote, "The network is not the moat. The
understanding is." as its own beat, then the three beliefs as three cards. Visual: two founder islands and
the bridge that builds itself between them (context before connections).

**What is ID?**: heading and sub, then "What goes into your ID?" as four items **all visible with their
lines** (no hover-only text); choosing one also turns the board to that room. Then "Your District":
"A space that grows…" with the board growing tile by tile.

**For Founders**: six numbered tools in a grid, each with a small still of where it lives (Ask ID, the
simulator, industries, the Cafe, islands, harbour boats).

**How it works**: six numbered steps down the page beside one pinned scene that moves on with each step:
empty board → District built → Cafe → toolkit → islands and a bridge → the board with a new tile.

**For Investors & Institutions**: heading and sub, "From isolated profiles to ecosystem understanding." and
the three capabilities. Visual: many small islands seen from high above with bridges between some of them.
No "Project 1…6".

**About**: "Ideas. People. Possibilities." set large, the quote, the paragraph, two buttons.

**Privacy Policy, Help Centre**: short placeholder pages ("coming soon"), so footer links work.

**Also**: a real 404 page; `sitemap.xml`, `robots.txt`; a title, description and preview image for every page.

## 9. Quality bar

- Works at 360 px wide through to large desktops. No sideways scroll.
- Keyboard: every link and button reachable, visible focus ring, skip link, headings in order.
- Text contrast meets WCAG AA everywhere, including over scenes (text never sits on a moving picture
  without a solid or strongly dimmed backing).
- `prefers-reduced-motion`: no auto-rotation, no scrolling band, no fly-ins; stills instead.
- Fast: the 3D code is loaded only when a scene is about to show; first paint is text and SVG.
  The home page's first load of JavaScript (without the 3D chunk) should stay small.
- `pnpm typecheck`, `pnpm lint` and `pnpm build` all pass with no warnings you introduced.

## 10. Order of work

1. Scaffold, tokens, fonts, `Nav`, `Footer`, `Cta`, content files. All nine pages complete with plain
   layouts and `HexMap` stills. **The site must be complete and good at this point even with no 3D.**
2. `PixelEdge`, `Band`, page polish, responsive, accessibility, metadata.
3. `Stage` + the live District in the home hero and the four room buttons.
4. Cafe, islands and the pinned scrolling scenes (home toolkit, How it works, Philosophy, Investors).
5. Checks, then a short `README.md`: how to run, where the words live, what is an addition, what is left.

## 11. What to hand back

A short report: what was built, what was checked and how, anything from this plan that was not done or was
done differently and why, and questions for the client (live product address for the buttons, licensed
fonts, Privacy and Help text, preview image).
