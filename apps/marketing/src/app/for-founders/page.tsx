import type { Metadata } from "next";

import { Cta } from "@/components/Button";
import { HexMap } from "@/components/HexMap";
import { Pixels } from "@/components/Pixels";
import { Container, Eyebrow } from "@/components/Section";
import { ALT, META } from "@/content/additions";
import { FOUNDERS } from "@/content/founders";
import type { SceneSpec } from "@/scenes/types";

export const metadata: Metadata = {
  title: META.founders.title,
  description: META.founders.description,
  openGraph: { title: META.founders.heading, description: META.founders.description },
};

/** Where each tool lives, as a small still. */
const PLACES: Record<(typeof FOUNDERS.tools)[number]["place"], { spec: SceneSpec; label: string }> = {
  askid: { spec: { kind: "district", focus: "id" }, label: ALT.askid },
  simulator: { spec: { kind: "district", focus: "progress" }, label: ALT.simulator },
  industries: { spec: { kind: "district", focus: "industries" }, label: ALT.industries },
  cafe: { spec: { kind: "cafe" }, label: ALT.cafe },
  islands: { spec: { kind: "islands", mode: "two" }, label: ALT.islands },
  harbour: { spec: { kind: "islands", mode: "harbour" }, label: ALT.harbour },
};

export default function ForFounders() {
  const f = FOUNDERS;
  return (
    <>
      <section className="relative overflow-hidden">
        <Pixels variant="light" className="text-persimmon" />
        <Container className="relative pt-12 pb-16 sm:pt-20 sm:pb-20">
          <Eyebrow>{f.eyebrow}</Eyebrow>
          <h1 className="display mt-6 max-w-[15ch] text-[clamp(44px,7.5vw,104px)]">{f.heading}</h1>
          <p className="mt-7 max-w-[56ch] text-[19px] leading-relaxed text-ink2 sm:text-[21px]">{f.sub}</p>
        </Container>
      </section>

      <section className="on-dark relative overflow-hidden bg-matte py-16 text-beige sm:py-24">
        <Container className="relative">
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {f.tools.map((t) => {
              const place = PLACES[t.place];
              return (
                <li key={t.n} className="flex flex-col overflow-hidden rounded-[6px] bg-[#232323]">
                  <div className="aspect-[16/10] w-full">
                    <HexMap spec={place.spec} label={place.label} close fill />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
                    <span className="text-[15px] font-bold tracking-[0.1em] text-persimmon-light">{t.n}</span>
                    <h2 className="display text-[26px] sm:text-[30px]">{t.title}</h2>
                    <p className="text-[17px] leading-relaxed text-beige/85">{t.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <Cta label={f.button} tone="ember" className="mt-12" />
        </Container>
      </section>
    </>
  );
}
