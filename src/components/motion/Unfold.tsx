import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface UnfoldProps {
  id?: string;
  /** When the section is fully open. */
  openAt: "start 45%" | "end end";
  className?: string;
  cursor?: string;
  children: ReactNode;
}

/** A coloured section that opens from a rounded card to the full width as you scroll to it. */
const Unfold = ({ id, openAt, className, cursor, children }: UnfoldProps) => {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", openAt] });
  const side = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const clipPath = useMotionTemplate`inset(0% ${side}% round ${radius}px)`;

  return (
    <motion.section ref={ref} id={id} data-cursor={cursor} className={className} style={still ? undefined : { clipPath }}>
      {children}
    </motion.section>
  );
};

export default Unfold;
