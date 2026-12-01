"use client";

import { PillLink } from "@/components/Button";
import { RoomStage, RoomWords, useRoom } from "@/components/RoomBoard";
import { Container } from "@/components/Section";
import { HOME } from "@/content/home";
import { WHAT_IS_ID } from "@/content/what-is-id";

/** Two large cards (Forest Green, Persimmon); the four words turn the District to each room. */
export function HomeCards() {
  const [room, setRoom] = useRoom();
  const { green, persimmon } = HOME.cards;
  const choices = HOME.words.map((w) => ({ key: w.word, label: w.word, room: w.room, line: WHAT_IS_ID.items.find((i) => i.room === w.room)?.body }));
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="on-dark flex flex-col justify-between gap-10 rounded-[6px] bg-forest p-7 text-beige sm:p-10 lg:aspect-square">
            <h2 className="display text-[36px] sm:text-[52px]">{green.heading}</h2>
            <div>
              <p className="max-w-[48ch] text-[17px] leading-relaxed text-beige/90 sm:text-[18px]">{green.body}</p>
              <PillLink href={green.button.href} label={green.button.label} tone="light" className="mt-7" />
            </div>
          </article>
          <article className="on-ember flex flex-col justify-between gap-10 rounded-[6px] bg-persimmon p-7 text-matte sm:p-10 lg:aspect-square">
            <h2 className="display text-[36px] sm:text-[52px]">{persimmon.heading}</h2>
            <div>
              <p className="max-w-[48ch] text-[17px] leading-relaxed sm:text-[18px]">{persimmon.body}</p>
              <div className="mt-7">
                <RoomWords choices={choices} room={room} onChoose={setRoom} />
              </div>
            </div>
          </article>
        </div>
        <div className="mt-5">
          <RoomStage room={room} />
        </div>
      </Container>
    </section>
  );
}
