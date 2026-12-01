import type { Metadata } from "next";

import { Cta, PillLink } from "@/components/Button";
import { PixelEdge, Pixels, edgeAspect } from "@/components/Pixels";
import { Container } from "@/components/Section";
import { Stage } from "@/components/Stage";
import { ALT, META } from "@/content/additions";
import { PHILOSOPHY } from "@/content/philosophy";

export const metadata: Metadata = {
  title: META.philosophy.title,
  description: META.philosophy.description,
  openGraph: { title: META.philosophy.heading, description: META.philosophy.description },
};

export default function Philosophy() {
  const p = PHILOSOPHY;
  return (
    <>
      <section>
        <Container className="grid items-center gap-10 pt-12 pb-16 sm:pt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 lg:pb-24">
          <div>
            <h1 className="display text-[clamp(44px,7vw,96px)]">{p.heading}</h1>
            <p className="mt-7 max-w-[44ch] text-[19px] leading-relaxed text-ink2 sm:text-[21px]">{p.sub}</p>
          </div>
          <figure className="w-full">
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: edgeAspect("corner") }}>
              <Stage spec={{ kind: "islands", mode: "two" }} label={ALT.twoIslands} caption autoRotate />
              <PixelEdge name="corner" className="text-beige" />
            </div>
          </figure>
        </Container>
      </section>

      {/* The quote, full width */}
      <section className="on-ember border-y-2 border-matte bg-persimmon py-16 text-matte sm:py-24">
        <Container>
          <blockquote className="display max-w-[22ch] text-[clamp(36px,6vw,84px)]">{p.quote}</blockquote>
          <p className="mt-10 max-w-[58ch] text-[18px] leading-relaxed sm:text-[20px]">{p.body1}</p>
        </Container>
      </section>

      {/* The statement, its own beat */}
      <section className="on-dark relative overflow-hidden bg-matte py-20 text-beige sm:py-32">
        <Pixels variant="dark" className="text-persimmon" />
        <Container className="relative">
          <p className="display max-w-[18ch] text-[clamp(40px,7vw,100px)]">{p.statement}</p>
          <p className="mt-10 max-w-[52ch] text-[18px] leading-relaxed text-beige/90 sm:text-[20px]">{p.body2}</p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="display text-[40px] sm:text-[60px]">{p.beliefsHeading}</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {p.beliefs.map((b, i) => (
              <li key={b.title} className={`flex flex-col gap-4 rounded-[6px] p-7 sm:p-8 ${i === 1 ? "on-dark bg-forest text-beige" : "border-2 border-matte bg-cream"}`}>
                <span aria-hidden className="h-4 w-4 bg-persimmon" />
                <h3 className="display text-[28px] sm:text-[32px]">{b.title}</h3>
                <p className={`text-[17px] leading-relaxed ${i === 1 ? "text-beige/90" : "text-ink2"}`}>{b.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <PillLink href={p.buttons.secondary.href} label={p.buttons.secondary.label} tone="outline-dark" />
            <Cta label={p.buttons.primary} tone="dark" />
          </div>
        </Container>
      </section>
    </>
  );
}
