import type { Metadata } from "next";

import { Cta } from "@/components/Button";
import { Pixels } from "@/components/Pixels";
import { Container } from "@/components/Section";
import { StoryScroller, type StoryItem } from "@/components/StoryScroller";
import { ALT, META } from "@/content/additions";
import { HOW_IT_WORKS } from "@/content/how-it-works";
import type { SceneSpec } from "@/scenes/types";

export const metadata: Metadata = {
  title: META.howItWorks.title,
  description: META.howItWorks.description,
  openGraph: { title: META.howItWorks.heading, description: META.howItWorks.description },
};

/** Empty board → District built → Cafe → toolkit → islands and a bridge → the board with a new tile. */
const SCENES: Record<(typeof HOW_IT_WORKS.steps)[number]["scene"], { spec: SceneSpec; label: string }> = {
  empty: { spec: { kind: "district", variant: "empty" }, label: ALT.districtEmpty },
  district: { spec: { kind: "district" }, label: ALT.district },
  cafe: { spec: { kind: "cafe" }, label: ALT.cafe },
  toolkit: { spec: { kind: "district", focus: "id" }, label: ALT.toolkit },
  bridge: { spec: { kind: "islands", mode: "two" }, label: ALT.twoIslands },
  newtile: { spec: { kind: "district", variant: "newtile" }, label: ALT.districtNewTile },
};

export default function HowItWorks() {
  const h = HOW_IT_WORKS;
  const story: StoryItem[] = h.steps.map((s) => ({ n: s.n, title: s.title, body: s.body, ...SCENES[s.scene] }));
  return (
    <>
      <section className="relative overflow-hidden">
        <Pixels variant="light" className="text-persimmon" />
        <Container className="relative pt-12 pb-16 sm:pt-20 sm:pb-20">
          <h1 className="display max-w-[15ch] text-[clamp(44px,7.5vw,104px)]">{h.heading}</h1>
          <p className="mt-7 max-w-[60ch] text-[19px] leading-relaxed text-ink2 sm:text-[21px]">{h.sub}</p>
        </Container>
      </section>
      <section className="border-t-2 border-matte bg-sand py-16 sm:py-20">
        <Container>
          <StoryScroller items={story} headingLevel={2} />
          <Cta label={h.button} tone="dark" className="mt-14" />
        </Container>
      </section>
    </>
  );
}
