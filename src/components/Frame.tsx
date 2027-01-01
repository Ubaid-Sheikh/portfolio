import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FrameProps {
  children: ReactNode;
  /** Draws the frame when true. Leave out to draw it on arrival. */
  selected?: boolean;
  className?: string;
}

const corners = ["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-left-[5px] -bottom-[5px]", "-right-[5px] -bottom-[5px]"];

/** A selection box with handles, like an object picked on a whiteboard. */
const Frame = ({ children, selected = true, className }: FrameProps) => {
  const still = useReducedMotion();
  return (
    <span className={cn("relative inline-block px-[0.09em] pb-[0.15em] pt-[0.04em]", className)}>
      {children}
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 border-2 border-teal-ink"
        initial={still ? false : { clipPath: "inset(0% 100% 100% 0%)" }}
        animate={{ clipPath: selected ? "inset(-10% -10% -10% -10%)" : "inset(0% 100% 100% 0%)" }}
        transition={{ duration: still ? 0 : 0.6, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
      >
        {corners.map((corner) => (
          <span key={corner} className={cn("absolute h-2.5 w-2.5 border-2 border-teal-ink bg-paper", corner)} />
        ))}
      </motion.span>
    </span>
  );
};

export default Frame;
