"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ALT } from "@/content/additions";
import { NAV, NAV_CTA } from "@/content/site";

import { Cta } from "./Button";
import { IdMark } from "./IdMark";

/** Sticky Matte Black bar: the Persimmon logo, six links, "Create your ID". On smaller screens a menu sheet. */
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheet.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !sheet.current) return;
      // Keep focus inside the open menu.
      const items = [button.current, ...Array.from(sheet.current.querySelectorAll<HTMLElement>("a,button"))].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="on-dark sticky top-0 z-50 bg-matte text-beige">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={ALT.logoHome} aria-current={current("/")} className="flex items-center text-persimmon">
          <IdMark size={30} />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current(l.href)}
                  className={`relative block rounded-full px-3 py-2 text-[14.5px] font-semibold transition-colors hover:text-persimmon-light ${
                    pathname === l.href ? "text-persimmon-light" : "text-beige"
                  }`}
                >
                  {l.label}
                  {pathname === l.href ? <span aria-hidden className="absolute inset-x-3 -bottom-0.5 h-[3px] bg-persimmon" /> : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Cta label={NAV_CTA} tone="ember" className="ml-auto hidden sm:inline-flex xl:ml-0" />

        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="menu-sheet"
          aria-label={open ? ALT.menuClose : ALT.menuOpen}
          onClick={() => setOpen((o) => !o)}
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border-2 border-beige/40 hover:border-beige sm:ml-0 xl:hidden"
        >
          <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open ? (
        <div id="menu-sheet" ref={sheet} role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-matte xl:hidden">
          <nav aria-label="Main" className="mx-auto flex min-h-full max-w-[1360px] flex-col px-4 pt-6 pb-10 sm:px-6">
            <ul className="flex flex-col">
              {[{ label: "Home", href: "/" }, ...NAV].map((l) => (
                <li key={l.href} className="border-b border-beige/15">
                  <Link
                    href={l.href}
                    aria-current={current(l.href)}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 py-4 text-[26px] leading-tight font-bold tracking-[-0.02em] sm:text-[32px] ${pathname === l.href ? "text-persimmon-light" : "text-beige"}`}
                  >
                    {pathname === l.href ? <span aria-hidden className="h-3 w-3 bg-persimmon" /> : null}
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Cta label={NAV_CTA} tone="ember" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
