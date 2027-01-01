import { useEffect, useRef, useState } from "react";
import Arrow from "@/components/Arrow";

const canUse = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The visitor's cursor, in the style of a shared whiteboard. It sits exactly on
 * the real pointer, and shows the `data-cursor` text of whatever is under it.
 */
const Cursor = () => {
  const ref = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const [enabled] = useState(canUse);

  useEffect(() => {
    const cursor = ref.current;
    const tag = tagRef.current;
    if (!enabled || !cursor || !tag) return;

    const hide = () => {
      cursor.style.opacity = "0";
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      // Only take over once we know where the pointer is.
      document.documentElement.classList.add("own-cursor");
      cursor.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 2}px)`;
      const target = e.target instanceof Element ? e.target : null;
      const typing = target?.closest("input, textarea");
      cursor.style.opacity = typing ? "0" : "1";
      const label = target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (label) tag.textContent = label;
      tag.style.transform = label ? "scale(1)" : "scale(0)";
    };
    // What is under the pointer changes while scrolling, so drop the label.
    const scroll = () => {
      tag.style.transform = "scale(0)";
    };
    const press = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.addEventListener("animationend", () => ripple.remove());
      document.body.append(ripple);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.documentElement.classList.remove("own-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ref} className="pointer text-navy opacity-0" aria-hidden="true">
      <Arrow />
      <span
        ref={tagRef}
        className="tag absolute left-[19px] top-[19px] origin-top-left scale-0 bg-navy ring-2 ring-white transition-transform duration-200"
      />
    </div>
  );
};

export default Cursor;
