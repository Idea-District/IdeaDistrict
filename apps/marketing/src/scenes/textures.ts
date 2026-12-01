/**
 * Canvas textures for signs, the chalkboard, table cards and the noticeboard.
 * Copied (trimmed) from idea-district-app/apps/web/src/features/cafe/scene/textures.ts.
 */
import { CanvasTexture, SRGBColorSpace } from "three";

import { C } from "./palette";

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, font: string) => void;

/** Text and patterns are drawn on a 2D canvas so they use the site's own fonts, offline. */
export function canvasTexture(w: number, h: number, draw: Draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const font = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
  draw(ctx, w, h, font);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[\s,.;:]+\S*$/, "")}…`;
    return kept;
  }
  return lines;
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function chalkboardTexture(question: string) {
  return canvasTexture(1024, 512, (ctx, w, _h, font) => {
    ctx.fillStyle = "#1f2321";
    ctx.fillRect(0, 0, w, 512);
    ctx.fillStyle = C.emberLight;
    ctx.font = `700 34px ${font}`;
    ctx.letterSpacing = "6px";
    ctx.fillText("TODAY'S DAILY BREW", 56, 82);
    ctx.letterSpacing = "0px";
    ctx.fillStyle = "#f3f3e8";
    ctx.font = `600 50px ${font}`;
    wrap(ctx, question, w - 112, 4).forEach((l, i) => ctx.fillText(l, 56, 160 + i * 64));
  });
}

/** A flat sign: text centred on a colour. */
export function signTexture(text: string, opts: { bg: string; fg: string; w?: number; h?: number }) {
  const w = opts.w ?? 1024;
  const h = opts.h ?? 256;
  return canvasTexture(w, h, (ctx, cw, ch, font) => {
    ctx.fillStyle = opts.bg;
    ctx.fillRect(0, 0, cw, ch);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = opts.fg;
    ctx.font = `800 ${Math.round(ch * 0.34)}px ${font}`;
    ctx.letterSpacing = `${Math.round(ch * 0.04)}px`;
    ctx.fillText(text, cw / 2, ch / 2);
  });
}

/** The little folded card on a table, with its topic. */
export function tableTentTexture(title: string, status: string) {
  return canvasTexture(512, 320, (ctx, w, _h, font) => {
    ctx.fillStyle = C.cream;
    ctx.fillRect(0, 0, w, 320);
    ctx.fillStyle = C.ember;
    ctx.fillRect(0, 0, w, 14);
    ctx.fillStyle = C.emberDeep;
    ctx.font = `700 26px ${font}`;
    ctx.fillText(status.toUpperCase(), 28, 62);
    ctx.fillStyle = C.ink;
    ctx.font = `700 40px ${font}`;
    wrap(ctx, title, w - 56, 4).forEach((l, i) => ctx.fillText(l, 28, 120 + i * 48));
  });
}

export function noticeTexture(items: { label: string; title: string }[]) {
  return canvasTexture(1024, 640, (ctx, w, h, font) => {
    ctx.fillStyle = "#c9b79c"; // cork
    ctx.fillRect(0, 0, w, h);
    const rnd = seeded(11);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = rnd() > 0.5 ? "rgba(120,90,60,0.18)" : "rgba(255,255,255,0.12)";
      ctx.fillRect(rnd() * w, rnd() * h, 3, 3);
    }
    ctx.fillStyle = C.ink;
    ctx.font = `800 40px ${font}`;
    ctx.letterSpacing = "6px";
    ctx.fillText("WHAT'S ON", 48, 72);
    ctx.letterSpacing = "0px";
    items.slice(0, 3).forEach((it, i) => {
      const x = 48 + i * 318;
      const y = 120 + (i % 2) * 40;
      ctx.save();
      ctx.translate(x + 140, y + 200);
      ctx.rotate((i - 1) * 0.035);
      ctx.fillStyle = C.cream;
      ctx.fillRect(-140, -200, 280, 380);
      ctx.fillStyle = C.ember;
      ctx.beginPath();
      ctx.arc(0, -180, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.emberDeep;
      ctx.font = `700 24px ${font}`;
      ctx.fillText(it.label.toUpperCase(), -116, -128);
      ctx.fillStyle = C.ink;
      ctx.font = `700 34px ${font}`;
      wrap(ctx, it.title, 232, 6).forEach((l, j) => ctx.fillText(l, -116, -78 + j * 42));
      ctx.restore();
    });
  });
}

/** The ID's crown: its founder's initial on Persimmon. */
export function initialTexture(initial: string) {
  return canvasTexture(256, 256, (ctx, w, h, font) => {
    ctx.fillStyle = C.ember;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = C.ink;
    ctx.font = `800 170px ${font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initial, w / 2, h / 2 + 8);
  });
}
