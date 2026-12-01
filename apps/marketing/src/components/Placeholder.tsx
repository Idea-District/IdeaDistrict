import { PillLink } from "@/components/Button";
import { Pixels } from "@/components/Pixels";
import { Container } from "@/components/Section";

/** A short page for links whose content the client hasn't supplied yet (see content/additions.ts). */
export function Placeholder({ heading, body, back }: { heading: string; body: string; back?: string }) {
  return (
    <section className="relative overflow-hidden">
      <Pixels variant="light" className="text-persimmon" />
      <Container className="relative flex min-h-[55vh] flex-col justify-center py-20">
        <h1 className="display text-[clamp(44px,7vw,96px)]">{heading}</h1>
        <p className="mt-6 text-[19px] text-ink2 sm:text-[21px]">{body}</p>
        {back ? <PillLink href="/" label={back} tone="dark" className="mt-10 self-start" /> : null}
      </Container>
    </section>
  );
}
