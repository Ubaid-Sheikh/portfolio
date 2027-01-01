import { useEffect, useRef } from "react";

const GAP = 28;
const REACH = 150;

/** Whiteboard dots that swell and lean away from the pointer. */
const DotGrid = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let rest = "";
    let lit = "";
    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      rest = `rgb(${styles.getPropertyValue("--ink")} / 0.17)`;
      lit = `rgb(${styles.getPropertyValue("--teal-ink")})`;
    };
    readColors();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
    let force = 0;
    let goal = 0;
    let frame = 0;
    let width = 0;
    let height = 0;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const near: [number, number, number][] = [];
      context.fillStyle = rest;
      context.beginPath();
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy);
          const pull = force * Math.max(0, 1 - distance / REACH);
          if (pull > 0.02) {
            const push = (pull * 9) / (distance || 1);
            near.push([x + dx * push, y + dy * push, 1.2 + pull * 2.4]);
          } else {
            context.moveTo(x + 1.2, y);
            context.arc(x, y, 1.2, 0, 7);
          }
        }
      }
      context.fill();
      context.fillStyle = lit;
      near.forEach(([x, y, radius]) => {
        context.globalAlpha = Math.min(1, 0.15 + (radius - 1.2) / 2.2);
        context.beginPath();
        context.arc(x, y, radius, 0, 7);
        context.fill();
      });
      context.globalAlpha = 1;
    };

    const tick = () => {
      force += (goal - force) * 0.14;
      draw();
      frame = Math.abs(goal - force) > 0.01 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      const inside = e.clientY < box.bottom && e.clientY > box.top;
      if (!inside && goal === 0) return;
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      goal = inside ? 1 : 0;
      wake();
    };
    const leave = () => {
      goal = 0;
      wake();
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    resize.observe(canvas);
    const theme = new MutationObserver(() => {
      readColors();
      draw();
    });
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    if (!still) {
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
};

export default DotGrid;
