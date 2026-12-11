import type { ReactNode } from "react";
import { Corner, Flourish } from "./ornaments";
import { toDevanagari } from "../lib/utils";

export function SectionTitle({
  index,
  title,
  hindi,
  meaning,
}: {
  index: number;
  title: string;
  hindi: string;
  meaning: string;
}) {
  return (
    <div className="reveal mb-12 flex flex-col items-center text-center">
      <span className="mb-2 font-deva text-2xl text-gold">{toDevanagari(index)}</span>
      <p className="font-deva text-lg text-kumkum">{hindi}</p>
      <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{title}</h2>
      <p className="mt-1 font-serif text-lg italic text-ink-soft">{meaning}</p>
      <Flourish className="mt-5 w-64" />
    </div>
  );
}

/** Card with ornamental gold corners, like the border of a miniature painting. */
export function OrnateCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-sm border border-line bg-card/85 shadow-[0_18px_50px_-30px_rgba(120,40,10,0.55)] backdrop-blur-[2px] ${className}`}>
      <Corner className="pointer-events-none absolute -left-1 -top-1 h-10 w-10" />
      <Corner className="pointer-events-none absolute -right-1 -top-1 h-10 w-10 rotate-90" />
      <Corner className="pointer-events-none absolute -bottom-1 -right-1 h-10 w-10 rotate-180" />
      <Corner className="pointer-events-none absolute -bottom-1 -left-1 h-10 w-10 -rotate-90" />
      {children}
    </div>
  );
}
