import type { Metadata } from "next";

import { PillLink } from "@/components/Button";
import { PixelEdge, Pixels, edgeAspect } from "@/components/Pixels";
import { Container } from "@/components/Section";
import { Stage } from "@/components/Stage";
import { ALT, META } from "@/content/additions";
import { INVESTORS } from "@/content/investors";

export const metadata: Metadata = {
  title: META.investors.title,
  description: META.investors.description,
  openGraph: { title: META.investors.heading, description: META.investors.description },
};

export default function Investors() {
  const v = INVESTORS;
  return (
    <>
      <section className="relative overflow-hidden">
        <Pixels variant="light" className="text-persimmon" />
        <Container className="relative pt-12 pb-16 sm:pt-20 sm:pb-20">
          <h1 className="display max-w-[14ch] text-[clamp(44px,7.5vw,104px)]">{v.heading}</h1>
          <p className="mt-7 max-w-[58ch] text-[19px] leading-relaxed text-ink2 sm:text-[21px]">{v.sub}</p>
        </Container>
        <Container className="relative pb-16 sm:pb-24">
          <figure>
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: edgeAspect("wide") }}>
              <Stage spec={{ kind: "islands", mode: "many" }} label={ALT.manyIslands} caption autoRotate />
              <PixelEdge name="wide" className="text-beige" />
            </div>
          </figure>
        </Container>
      </section>

      <section className="on-dark bg-forest py-16 text-beige sm:py-24">
        <Container>
          <h2 className="display max-w-[20ch] text-[40px] sm:text-[60px]">{v.capabilitiesHeading}</h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {v.capabilities.map((c) => (
              <li key={c.title} className="flex flex-col gap-4 rounded-[6px] border-2 border-beige/25 p-7 sm:p-8">
                <span aria-hidden className="h-4 w-4 bg-persimmon" />
                <h3 className="display text-[26px] sm:text-[30px]">{c.title}</h3>
                <p className="text-[17px] leading-relaxed text-beige/90">{c.body}</p>
              </li>
            ))}
          </ul>
          <PillLink href={v.button.href} label={v.button.label} tone="ember" className="mt-12" />
        </Container>
      </section>
    </>
  );
}
