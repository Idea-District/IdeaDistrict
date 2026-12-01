import type { Metadata } from "next";

import { Cta } from "@/components/Button";
import { IdItems } from "@/components/IdItems";
import { PixelEdge, Pixels, edgeAspect } from "@/components/Pixels";
import { Container, Eyebrow } from "@/components/Section";
import { Stage } from "@/components/Stage";
import { ALT, META } from "@/content/additions";
import { WHAT_IS_ID } from "@/content/what-is-id";

export const metadata: Metadata = {
  title: META.whatIsId.title,
  description: META.whatIsId.description,
  openGraph: { title: META.whatIsId.heading, description: META.whatIsId.description },
};

export default function WhatIsId() {
  const w = WHAT_IS_ID;
  return (
    <>
      <section className="relative overflow-hidden">
        <Pixels variant="light" className="text-persimmon" />
        <Container className="relative pt-12 pb-16 sm:pt-20 sm:pb-20">
          <Eyebrow>{w.eyebrow}</Eyebrow>
          <h1 className="display mt-6 max-w-[16ch] text-[clamp(44px,7.5vw,104px)]">{w.heading}</h1>
          <p className="mt-7 max-w-[52ch] text-[19px] leading-relaxed text-ink2 sm:text-[21px]">{w.sub}</p>
        </Container>
      </section>

      <section className="border-t-2 border-matte bg-sand py-16 sm:py-24">
        <Container>
          <IdItems heading={w.itemsHeading} items={w.items} />
        </Container>
      </section>

      <section className="on-dark bg-forest py-16 text-beige sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div>
            <Eyebrow tone="dark">{w.district.eyebrow}</Eyebrow>
            <h2 className="display mt-5 text-[40px] sm:text-[60px]">{w.district.heading}</h2>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed text-beige/90 sm:text-[20px]">{w.district.body}</p>
            <Cta label={w.district.button} tone="ember" className="mt-9" />
          </div>
          <figure>
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: edgeAspect("corner") }}>
              <Stage spec={{ kind: "district", variant: "grow" }} label={ALT.districtGrow} caption autoRotate />
              <PixelEdge name="corner" className="text-forest" />
            </div>
          </figure>
        </Container>
      </section>
    </>
  );
}
