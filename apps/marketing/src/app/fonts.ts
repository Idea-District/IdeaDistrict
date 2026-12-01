import localFont from "next/font/local";

/**
 * Fonts. The brand faces are Avenir Next (text) and Grift (display). Both are licensed, so they are
 * not bundled here. Avenir Next is installed on Apple devices and is used when present; everywhere
 * else Nunito Sans (SIL Open Font License, latin subset, served from this site) stands in.
 *
 * TO ADD THE LICENSED FONTS LATER: put the files in src/fonts/, then uncomment the two blocks below
 * and add `${brandText.variable} ${brandDisplay.variable}` to the <html> className in layout.tsx.
 * They set --font-brand-text and --font-brand-display, which globals.css already puts first.
 */
export const fallback = localFont({
  src: [
    { path: "../fonts/nunito-sans-latin.woff2", weight: "200 1000", style: "normal" },
    { path: "../fonts/nunito-sans-latin-italic.woff2", weight: "200 1000", style: "italic" },
  ],
  variable: "--font-fallback",
  display: "swap",
});

// export const brandText = localFont({
//   src: [
//     { path: "../fonts/AvenirNext-Regular.woff2", weight: "400", style: "normal" },
//     { path: "../fonts/AvenirNext-Bold.woff2", weight: "700", style: "normal" },
//   ],
//   variable: "--font-brand-text",
//   display: "swap",
// });
//
// export const brandDisplay = localFont({
//   src: [{ path: "../fonts/Grift-Bold.woff2", weight: "700", style: "normal" }],
//   variable: "--font-brand-display",
//   display: "swap",
// });
