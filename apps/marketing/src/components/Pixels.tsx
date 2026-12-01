/**
 * The brand's pixel-block motif, built from fixed numbers so it is identical on every visit.
 *
 * PixelEdge: the stepped "staircase" edge the Framer draft reveals its pictures through. It sits over a
 *   picture whose box has exactly the grid's aspect ratio (cols / rows), and paints the covered cells in
 *   the colour of the section behind (currentColor), plus a scatter of small loose squares.
 * Pixels: a few loose squares to decorate a section.
 */

type Cell = [number, number, number?]; // col, row, size (1 = one cell)

const EDGES = {
  /** Home hero: steps down from the top left, loose squares drifting into the picture. */
  hero: {
    cols: 12,
    rows: 12,
    covered: [5, 5, 4, 4, 3, 3, 2, 2, 1, 1, 0, 0],
    loose: [
      [5, 2, 0.5],
      [6.5, 0.5, 0.5],
      [4, 4.5, 0.5],
      [3.5, 6, 0.5],
      [2, 7.5, 0.5],
      [1.5, 9, 0.5],
      [0.5, 10.5, 0.5],
      [7.5, 1.5, 0.5],
      [10, 0, 0.5],
      [11.5, 0, 0.5],
    ] as Cell[],
  },
  /** A wide picture: steps in from the bottom left and top right corners. */
  wide: {
    cols: 16,
    rows: 7,
    covered: [0, 0, 0, 0, 1, 2, 3],
    loose: [
      [1, 4, 0.5],
      [2.5, 5, 0.5],
      [3.5, 6, 0.5],
      [15, 0, 1],
      [14, 0, 1],
      [15, 1, 1],
      [13.5, 1, 0.5],
      [12, 0.5, 0.5],
      [14.5, 2.5, 0.5],
    ] as Cell[],
  },
  /** A square-ish picture: one stepped corner at the top left. */
  corner: {
    cols: 10,
    rows: 8,
    covered: [3, 2, 1, 0, 0, 0, 0, 0],
    loose: [
      [3, 1, 0.5],
      [2, 2, 0.5],
      [1, 3, 0.5],
      [9, 0, 1],
      [8.5, 1, 0.5],
      [9.5, 1.5, 0.5],
    ] as Cell[],
  },
} as const;

export type EdgeName = keyof typeof EDGES;

export function edgeAspect(name: EdgeName) {
  const e = EDGES[name];
  return `${e.cols} / ${e.rows}`;
}

export function PixelEdge({ name, className = "" }: { name: EdgeName; className?: string }) {
  const e = EDGES[name];
  return (
    <svg aria-hidden viewBox={`0 0 ${e.cols} ${e.rows}`} preserveAspectRatio="none" shapeRendering="crispEdges" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} fill="currentColor">
      {e.covered.map((w, r) => (w > 0 ? <rect key={`c${r}`} x={0} y={r} width={w} height={1.02} /> : null))}
      {e.loose.map(([x, y, s = 1], i) => (
        <rect key={`l${i}`} x={x} y={y} width={s} height={s} />
      ))}
    </svg>
  );
}

const SCATTERS: Record<string, { x: string; y: string; s: number }[]> = {
  footer: [
    { x: "92%", y: "8%", s: 28 },
    { x: "88%", y: "22%", s: 14 },
    { x: "96%", y: "30%", s: 14 },
    { x: "4%", y: "88%", s: 14 },
  ],
  dark: [
    { x: "3%", y: "6%", s: 22 },
    { x: "6%", y: "14%", s: 11 },
    { x: "94%", y: "86%", s: 22 },
    { x: "90%", y: "92%", s: 11 },
  ],
  light: [
    { x: "95%", y: "10%", s: 18 },
    { x: "92%", y: "18%", s: 9 },
    { x: "2%", y: "90%", s: 9 },
  ],
};

export function Pixels({ variant, className = "" }: { variant: keyof typeof SCATTERS; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {SCATTERS[variant].map((p, i) => (
        <span key={i} className="absolute block bg-current" style={{ left: p.x, top: p.y, width: p.s, height: p.s }} />
      ))}
    </div>
  );
}

/** A stepped Persimmon block (the draft's big pixel shapes), cut with fixed steps at two corners. */
export const STEPPED_CLIP =
  "polygon(0 0, calc(100% - 48px) 0, calc(100% - 48px) 24px, calc(100% - 24px) 24px, calc(100% - 24px) 48px, 100% 48px, 100% 100%, 48px 100%, 48px calc(100% - 24px), 24px calc(100% - 24px), 24px calc(100% - 48px), 0 calc(100% - 48px))";
