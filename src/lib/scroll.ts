import Lenis from "lenis";
import { cancelFrame, frame, type FrameData } from "framer-motion";

let lenis: Lenis | null = null;

/** Makes the mouse wheel glide. Touch screens keep their own scrolling. */
export const startSmoothScroll = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const instance = new Lenis({
    lerp: 0.085,
    // Leave the wheel alone while a dialog is open.
    prevent: () => document.body.hasAttribute("data-scroll-locked"),
  });
  lenis = instance;
  // Share one frame loop, so scroll animations never run a frame behind.
  const tick = ({ timestamp }: FrameData) => instance.raf(timestamp);
  frame.update(tick, true);
  return () => {
    cancelFrame(tick);
    instance.destroy();
    lenis = null;
  };
};

/** Goes to a position without an animation, for page changes. */
export const jumpTo = (target: HTMLElement | number) => {
  const to = typeof target === "number" ? target : window.scrollY + target.getBoundingClientRect().top - 32;
  if (lenis) lenis.scrollTo(to, { immediate: true, force: true });
  else window.scrollTo(0, to);
};

/** Glides until the element is on screen. "start" puts it at the top. */
export const glideTo = (element: HTMLElement, place: "start" | "visible") => {
  const { top, bottom } = element.getBoundingClientRect();
  const below = bottom - window.innerHeight + 40;
  if (place === "visible" && below <= 0) return;
  const to = window.scrollY + (place === "start" ? top - 16 : below);
  if (lenis) lenis.scrollTo(to, { duration: 1.3 });
  else window.scrollTo(0, to);
};
