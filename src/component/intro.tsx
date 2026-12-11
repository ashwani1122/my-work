import { useEffect, useRef, useState } from "react";
import { Mandala } from "./ornaments";

const DRAW_TIME = 3000; // mandala traces in, "namaste" appears
const OPEN_TIME = 1100; // doors swing apart

/**
 * Opening ceremony: a mandala draws itself in gold on kumkum-red palace
 * doors, "नमस्ते" appears, then the doors part to reveal the page.
 */
export default function IntroSequence({
  onReveal,
  onComplete,
}: {
  onReveal: () => void;
  onComplete: () => void;
}) {
  const [open, setOpen] = useState(false);
  const doneRef = useRef(false);
  const revealRef = useRef(onReveal);
  const completeRef = useRef(onComplete);
  revealRef.current = onReveal;
  completeRef.current = onComplete;
  const skipRef = useRef<HTMLButtonElement | null>(null);
  const openRef = useRef<() => void>(() => {});

  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);
    skipRef.current?.focus({ preventScroll: true });

    const timers: number[] = [];
    const openDoors = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setOpen(true);
      revealRef.current();
      timers.push(window.setTimeout(() => completeRef.current(), OPEN_TIME));
    };
    timers.push(window.setTimeout(openDoors, DRAW_TIME));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") openDoors();
    };
    window.addEventListener("keydown", onKey);
    openRef.current = openDoors;

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      html.style.overflow = prev;
    };
  }, []);

  const skip = () => openRef.current();

  const doorPattern =
    "radial-gradient(circle at 50% 50%, rgba(244,197,66,0.22) 1.4px, transparent 2px) 0 0/26px 26px, radial-gradient(circle at 50% 50%, rgba(244,197,66,0.12) 1.4px, transparent 2px) 13px 13px/26px 26px, linear-gradient(160deg, #8f1022 0%, #6d0b1a 55%, #4a0711 100%)";

  return (
    <div
      className={`fixed inset-0 z-[200] overflow-hidden ${open ? "doors-open pointer-events-none" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
    >
      <div className="door door-left absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#e0b45a]" style={{ background: doorPattern }}>
        <div className="absolute inset-y-6 right-4 w-px bg-[#e0b45a]/40" />
      </div>
      <div className="door door-right absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#e0b45a]" style={{ background: doorPattern }}>
        <div className="absolute inset-y-6 left-4 w-px bg-[#e0b45a]/40" />
      </div>

      <div className="intro-center absolute inset-0 flex flex-col items-center justify-center text-[#f4d58a]">
        <Mandala draw className="h-[min(70vw,420px)] w-[min(70vw,420px)] text-[#f4c542]" />
        <div className="absolute flex flex-col items-center">
          {/* dark halo so the text sits above the gold mandala lines, not among them */}
          <div className="fade-up pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[min(92vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(60,4,12,0.92)_0%,rgba(74,7,17,0.75)_45%,transparent_72%)]" style={{ animationDelay: "0.7s" }} />
          <p
            className="fade-up relative font-deva text-5xl text-[#fff3d6] sm:text-7xl"
            style={{ animationDelay: "0.9s", textShadow: "0 2px 18px rgba(40,0,8,0.9)" }}
          >
            नमस्ते
          </p>
          <p
            className="fade-up relative mt-4 rounded-full border border-[#e0b45a]/70 bg-[#3c040c]/90 px-5 py-1.5 font-serif text-lg italic tracking-wide text-[#fff3d6] shadow-[0_6px_24px_rgba(30,0,6,0.7)] sm:text-xl"
            style={{ animationDelay: "1.3s" }}
          >
            welcome to the work of Ashwani
          </p>
        </div>
      </div>

      <button
        ref={skipRef}
        type="button"
        onClick={skip}
        className="pointer-events-auto absolute bottom-6 right-6 rounded-full border border-[#e0b45a] px-4 py-1.5 font-serif text-sm italic text-[#f4d58a] transition hover:bg-[#e0b45a] hover:text-[#4a0711]"
      >
        enter →
      </button>
    </div>
  );
}
