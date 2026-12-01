import { ImageResponse } from "next/og";

import { brandMark } from "@/components/IdMark";
import { HOME } from "@/content/home";

/** The link-preview picture for every page: the logo, the home headline and a row of pixel blocks. */
export const alt = `Idea District. ${HOME.hero.headline.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ebecdc", padding: 72, position: "relative" }}>
        <svg viewBox={brandMark.viewBox} width={Math.round(70 * brandMark.aspectRatio)} height={70}>
          <path fillRule="evenodd" d={brandMark.path} fill="#ff6038" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 700, letterSpacing: -3, lineHeight: 1, color: "#191919" }}>
          {HOME.hero.headline.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <div style={{ position: "absolute", right: 0, top: 0, width: 380, height: 630, display: "flex", background: "#003d38" }} />
        <div style={{ position: "absolute", right: 380, top: 0, width: 60, height: 60, display: "flex", background: "#003d38" }} />
        <div style={{ position: "absolute", right: 380, top: 120, width: 60, height: 60, display: "flex", background: "#ff6038" }} />
        <div style={{ position: "absolute", right: 0, bottom: 0, width: 380, height: 120, display: "flex", background: "#ff6038" }} />
      </div>
    ),
    size,
  );
}
