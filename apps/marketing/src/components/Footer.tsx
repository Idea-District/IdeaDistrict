import Link from "next/link";

import { ALT } from "@/content/additions";
import { FOOTER, FOOTER_CTA } from "@/content/site";

import { Cta } from "./Button";
import { IdMark } from "./IdMark";
import { Pixels } from "./Pixels";

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-matte text-beige">
      <Pixels variant="footer" className="text-persimmon" />
      <div className="relative mx-auto grid max-w-[1360px] gap-10 px-4 pt-16 pb-12 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div className="flex flex-col items-start gap-8">
          <Link href="/" aria-label={ALT.logoHome} className="text-persimmon">
            <IdMark size={44} />
          </Link>
          <Cta label={FOOTER_CTA} tone="ember" />
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
            {FOOTER.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[15px] font-semibold text-beige/90 underline-offset-4 hover:text-persimmon-light hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
