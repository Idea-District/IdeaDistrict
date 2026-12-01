"use client";

import { RoomStage, useRoom } from "@/components/RoomBoard";
import type { Room } from "@/scenes/types";

type Item = { n: string; title: string; body: string; room: Room };

/** "What goes into your ID?": all four items visible with their lines; choosing one turns the board. */
export function IdItems({ heading, items }: { heading: string; items: readonly Item[] }) {
  const [room, setRoom] = useRoom();
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
      <div>
        <h2 className="display text-[40px] sm:text-[60px]">{heading}</h2>
        <ul className="mt-8 flex flex-col gap-3">
          {items.map((it) => {
            const on = room === it.room;
            return (
              <li key={it.n}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setRoom(it.room)}
                  className={`group grid w-full grid-cols-[auto_1fr] gap-x-5 gap-y-1 rounded-[6px] border-2 p-5 text-left transition-colors sm:p-6 ${
                    on ? "on-dark border-matte bg-matte text-beige" : "border-matte/80 bg-cream text-matte hover:bg-sand"
                  }`}
                >
                  <span className={`row-span-2 pt-1.5 text-[15px] font-bold tracking-[0.1em] ${on ? "text-persimmon-light" : "text-persimmon-deep"}`}>{it.n}</span>
                  <span className="display text-[24px] sm:text-[28px]">{it.title}</span>
                  <span className={`text-[17px] leading-relaxed ${on ? "text-beige/90" : "text-ink2"}`}>{it.body}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <RoomStage room={room} edge="corner" />
      </div>
    </div>
  );
}
