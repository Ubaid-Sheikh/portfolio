import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Guilloché: the fine line patterns engraved on watch dials and printed on
 * banknotes to stop copying. Each one is drawn from a small formula.
 */
export type Pattern = "rosette" | "petals" | "orbit" | "twin" | "tide" | "shield";

/** A point on line `i` (0 to 1) at position `t` (0 to 1). Coordinates run from -1 to 1. */
type Curve = (i: number, t: number) => [number, number];

const TAU = Math.PI * 2;
const polar = (r: number, angle: number): [number, number] => [Math.cos(angle) * r, Math.sin(angle) * r];

const patterns: Record<Pattern, { lines: number; steps: number; fill?: boolean; curve: Curve }> = {
  rosette: {
    lines: 44,
    steps: 720,
    curve: (i, t) => polar(0.66 + 0.3 * Math.cos(t * TAU * 12 + i * TAU) * Math.cos(t * TAU * 3 + i * Math.PI), t * TAU),
  },
  petals: {
    lines: 56,
    steps: 640,
    curve: (i, t) => polar((0.18 + 0.68 * i) * (1 + 0.13 * Math.sin(t * TAU * 8 + i * 9)), t * TAU),
  },
  orbit: {
    lines: 60,
    steps: 360,
    curve: (i, t) => {
      const turn = i * Math.PI;
      const x = 0.97 * Math.cos(t * TAU);
      const y = 0.4 * Math.sin(t * TAU);
      return [x * Math.cos(turn) - y * Math.sin(turn), x * Math.sin(turn) + y * Math.cos(turn)];
    },
  },
  twin: {
    lines: 52,
    steps: 640,
    curve: (i, t) => {
      const side = i < 0.5 ? -1 : 1;
      const k = (i * 2) % 1;
      const [x, y] = polar(0.42 + 0.2 * Math.cos(t * TAU * 9 + k * TAU), t * TAU);
      return [x + side * 0.34, y + side * 0.12];
    },
  },
  tide: {
    lines: 64,
    steps: 420,
    fill: true,
    curve: (i, t) => [
      t * 2.4 - 1.2,
      (i - 0.5) * 1.5 * (0.35 + 0.65 * Math.sin(t * Math.PI * 1.7 + 0.5) ** 2) +
        0.28 * Math.sin(t * TAU * 1.15 + i * 1.6) +
        0.03 * Math.sin(t * TAU * 16 + i * TAU * 2),
    ],
  },
  shield: {
    lines: 48,
    steps: 720,
    curve: (i, t) => polar(0.16 + 0.68 * i + 0.1 * (0.3 + i) * Math.cos(t * TAU * 3 + Math.PI / 2) + 0.022 * Math.cos(t * TAU * 48 + i * 40), t * TAU),
  },
};

interface EngravingProps {
  pattern: Pattern;
  /** Palette token the lines are drawn in. */
  color?: string;
  lineWidth?: number;
  /** Seconds the engraving takes to draw. 0 draws it at once. */
  duration?: number;
  className?: string;
}

const Engraving = ({ pattern, color = "gold", lineWidth = 0.7, duration = 2.4, className }: EngravingProps) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const { lines, steps, fill, curve } = patterns[pattern];
    const still = duration === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let drawn = 0;
    let begun = 0;
    let seen = false;

    const prepare = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      const { clientWidth: width, clientHeight: height } = canvas;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      const scale = Math.min(width, height) / 2;
      // `fill` patterns stretch to the whole box, the round ones keep their shape.
      const [sx, sy] = fill ? [width / 2, height / 2] : [scale, scale];
      context.setTransform(ratio * sx, 0, 0, ratio * sy, (width * ratio) / 2, (height * ratio) / 2);
      const rgb = getComputedStyle(document.documentElement).getPropertyValue(`--${color}`);
      context.strokeStyle = `rgb(${rgb})`;
      drawn = 0;
    };

    /** Adds the part of every line between the last drawn step and `to`. */
    const drawTo = (to: number) => {
      if (to <= drawn) return;
      context.beginPath();
      for (let line = 0; line < lines; line++) {
        for (let step = drawn; step <= to; step++) {
          const [x, y] = curve(line / lines, step / steps);
          if (step === drawn) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
      }
      context.save();
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.lineWidth = lineWidth * Math.min(window.devicePixelRatio, 2);
      context.stroke();
      context.restore();
      drawn = to;
    };

    const animate = (now: number) => {
      begun ||= now;
      const part = Math.min(1, (now - begun) / (duration * 1000));
      drawTo(Math.round((1 - (1 - part) ** 2) * steps));
      if (part < 1) frame = requestAnimationFrame(animate);
    };

    const onSight = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || seen) return;
      seen = true;
      prepare();
      if (still) drawTo(steps);
      else frame = requestAnimationFrame(animate);
    });
    onSight.observe(canvas);

    let size = `${canvas.clientWidth}x${canvas.clientHeight}`;
    const onResize = new ResizeObserver(() => {
      const next = `${canvas.clientWidth}x${canvas.clientHeight}`;
      if (next === size) return;
      size = next;
      if (!seen) return;
      cancelAnimationFrame(frame);
      prepare();
      drawTo(steps);
    });
    onResize.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      onSight.disconnect();
      onResize.disconnect();
    };
  }, [pattern, color, lineWidth, duration]);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none block", className)} />;
};

export default Engraving;
