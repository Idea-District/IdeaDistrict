/** The Persimmon band of scrolling capital text. Holds still under prefers-reduced-motion. */
export function Band({ text }: { text: string }) {
  const copies = Array.from({ length: 4 }, () => text);
  return (
    <section className="on-ember overflow-hidden border-y-2 border-matte bg-persimmon py-4 text-matte sm:py-5">
      <p className="sr-only">{text}</p>
      <div aria-hidden className="band-track flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {copies.map((t, i) => (
              <span key={i} className="display px-4 text-[28px] whitespace-nowrap sm:text-[40px]">
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
