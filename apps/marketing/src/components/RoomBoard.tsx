"use client";

import { useState, type ReactNode } from "react";


import { PixelEdge, edgeAspect } from "@/components/Pixels";
import { Stage } from "@/components/Stage";
import { ALT } from "@/content/additions";
import type { Room } from "@/scenes/types";

export type RoomChoice = { key: string; label: ReactNode; line?: string; room: Room };

/** Which room the District is turned to (null: the whole board). */
export function useRoom() {
  return useState<Room | null>(null);
}

/** The home page's four words, inside the Persimmon card. */
export function RoomWords({ choices, room, onChoose }: { choices: RoomChoice[]; room: Room | null; onChoose: (r: Room) => void }) {
  const chosen = choices.find((c) => c.room === room);
  return (
    <div>
      <div role="group" aria-label={ALT.roomPicker} className="flex flex-wrap gap-2">
        {choices.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={room === c.room}
            onClick={() => onChoose(c.room)}
            className={`flex min-h-[44px] items-center gap-2 rounded-full border-2 border-matte px-4 text-[14px] font-bold tracking-[0.08em] transition-colors ${
              room === c.room ? "bg-matte text-persimmon" : "text-matte hover:bg-matte/10"
            }`}
          >
            <span aria-hidden className={`h-2.5 w-2.5 ${room === c.room ? "bg-persimmon" : "bg-matte"}`} />
            {c.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 min-h-[3.2em] text-[17px] leading-snug font-semibold text-matte">
        {chosen?.line ?? ""}
      </p>
    </div>
  );
}

/** The wide District picture that follows the chosen room. */
export function RoomStage({ room, edge = "wide", edgeColor = "text-beige" }: { room: Room | null; edge?: "wide" | "corner"; edgeColor?: string }) {
  const label = room ? ALT.room[room] : ALT.district;
  return (
    <figure>
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: edgeAspect(edge) }}>
        <Stage spec={{ kind: "district", focus: room ?? "overview" }} label={label} caption />
        <PixelEdge name={edge} className={edgeColor} />
      </div>
    </figure>
  );
}
