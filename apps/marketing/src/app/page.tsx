import type { Metadata } from "next";

import { Band } from "@/components/Band";
import { Cta, PillLink } from "@/components/Button";
import { HomeCards } from "@/components/home/HomeCards";
import { LitSteps } from "@/components/home/LitSteps";
import { PixelEdge, Pixels, edgeAspect } from "@/components/Pixels";
import { Container, Eyebrow } from "@/components/Section";
import { Stage } from "@/components/Stage";
import { StoryScroller, type StoryItem } from "@/components/StoryScroller";
import { ALT, META } from "@/content/additions";
import { HOME } from "@/content/home";
import type { SceneSpec } from "@/scenes/types";

export const metadata: Metadata = {
  title: { absolute: `Idea District · ${META.home.heading}` },
  description: META.home.description,
};

const TOOLKIT_SCENES: { spec: SceneSpec; label: string }[] = [
  { spec: { kind: "cafe" }, label: ALT.cafe },
  { spec: { kind: "district" }, label: ALT.district },
  { spec: { kind: "district", focus: "id" }, label: ALT.toolkit },
];

export default function Home() {
  const { hero, toolkit, steps, closing } = HOME;
  const story: StoryItem[] = toolkit.items.map((it, i) => ({ ...it, ...TOOLKIT_SCENES[i] }));
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Container className="grid items-center gap-10 pt-10 pb-14 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 lg:pt-20 lg:pb-24">
          <div>
            <h1 className="display text-[clamp(52px,9vw,128px)]">
              {hero.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-7 max-w-[34ch] text-[19px] leading-relaxed text-ink2 sm:text-[21px]">{hero.sub}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Cta label={hero.primary} tone="dark" />
              <PillLink href={hero.secondary.href} label={hero.secondary.label} tone="outline-dark" />
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[560px] lg:max-w-none">
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: edgeAspect("hero") }}>
              <Stage spec={{ kind: "district" }} label={ALT.district} caption autoRotate fill />
              <PixelEdge name="hero" className="text-beige" />
            </div>
          </figure>
        </Container>
      </section>

      <Band text={HOME.marquee} />

      <HomeCards />

      {/* Toolkit */}
      <section className="border-t-2 border-matte bg-sand py-16 sm:py-24">
        <Container>
          <div className="max-w-[820px]">
            <Eyebrow>{toolkit.eyebrow}</Eyebrow>
            <h2 className="display mt-5 text-[40px] sm:text-[64px]">{toolkit.heading}</h2>
            <p className="mt-5 max-w-[52ch] text-[18px] leading-relaxed text-ink2 sm:text-[20px]">{toolkit.sub}</p>
          </div>
          <div className="mt-12">
            <StoryScroller items={story} />
          </div>
        </Container>
      </section>

      {/* Four steps */}
      <section className="on-dark relative overflow-hidden bg-matte py-20 text-beige sm:py-28">
        <Pixels variant="dark" className="text-persimmon" />
        <Container className="relative">
          <LitSteps steps={steps.items} />
          <div className="mt-16">
            <PillLink href={steps.button.href} label={steps.button.label} tone="ember" />
          </div>
        </Container>
      </section>

      {/* Closing */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid overflow-hidden rounded-[6px] bg-forest lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="on-dark flex flex-col justify-center p-7 text-beige sm:p-12">
              <Eyebrow tone="dark">{closing.eyebrow}</Eyebrow>
              <h2 className="display mt-5 text-[40px] sm:text-[60px]">{closing.heading}</h2>
              <p className="mt-5 max-w-[40ch] text-[18px] leading-relaxed text-beige/90">{closing.sub}</p>
              <Cta label={closing.button} tone="ember" className="mt-9 self-start" />
            </div>
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]">
              <Stage spec={{ kind: "cafe", tod: "evening" }} label={ALT.cafeDusk} caption autoRotate />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
