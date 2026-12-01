import type { Metadata } from "next";

import { Cta, PillLink } from "@/components/Button";
import { Pixels } from "@/components/Pixels";
import { Container, Eyebrow } from "@/components/Section";
import { ABOUT } from "@/content/about";
import { META } from "@/content/additions";

export const metadata: Metadata = {
  title: META.about.title,
  description: META.about.description,
  openGraph: { title: META.about.heading, description: META.about.description },
};

export default function About() {
  const a = ABOUT;
  return (
    <>
      <section className="relative overflow-hidden">
        <Pixels variant="light" className="text-persimmon" />
        <Container className="relative pt-12 pb-16 sm:pt-20 sm:pb-24">
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h1 className="display mt-6 text-[clamp(60px,13vw,190px)]">
            {a.heading.map((line, i) => (
              <span key={line} className={`block ${i === 1 ? "text-persimmon-deep" : ""}`}>
                {line}
              </span>
            ))}
          </h1>
        </Container>
      </section>
      <section className="on-dark relative overflow-hidden bg-matte py-16 text-beige sm:py-24">
        <Pixels variant="dark" className="text-persimmon" />
        <Container className="relative grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <blockquote className="display text-[clamp(32px,4.6vw,60px)] text-beige">{a.quote}</blockquote>
          <div>
            <p className="text-[18px] leading-relaxed text-beige/90 sm:text-[20px]">{a.body}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Cta label={a.buttons.primary} tone="ember" />
              <PillLink href={a.buttons.secondary.href} label={a.buttons.secondary.label} tone="outline-light" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
