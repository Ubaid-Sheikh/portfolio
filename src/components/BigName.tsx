import { useEffect, useRef } from "react";
import { profile } from "@/data/portfolio";

const LIGHT = 320;
const HEAVY = 800;

/** My name across the footer. Letters get heavier near the pointer. */
const BigName = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const name = ref.current;
    const moves = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!name || !moves) return;

    const letters = [...name.children] as HTMLElement[];
    const weights = letters.map(() => LIGHT);
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const draw = () => {
      let moving = false;
      const boxes = letters.map((letter) => letter.getBoundingClientRect());
      letters.forEach((letter, i) => {
        let pull = 0;
        if (pointer) {
          const box = boxes[i];
          const dx = (pointer.x - box.left - box.width / 2) / (box.height * 1.1);
          const dy = (pointer.y - box.top - box.height / 2) / box.height;
          pull = Math.max(0, 1 - Math.hypot(dx, dy));
        }
        const goal = LIGHT + (HEAVY - LIGHT) * pull * (2 - pull);
        weights[i] += (goal - weights[i]) * 0.14;
        if (Math.abs(goal - weights[i]) > 0.5) moving = true;
        letter.style.fontWeight = weights[i].toFixed(0);
      });
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };

    wake();
    // The footer is the area that reacts, so letters wake up before the pointer reaches them.
    const area = name.closest("footer") ?? name;
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="[container-type:inline-size]" aria-hidden="true">
      <div
        ref={ref}
        className="flex select-none justify-between font-display text-[20.5cqw] font-[620] leading-[0.95] tracking-[-0.03em] text-white"
      >
        {[...profile.name].map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </div>
    </div>
  );
};

export default BigName;
