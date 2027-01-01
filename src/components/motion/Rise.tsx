import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RiseProps {
  children: string;
  size?: "display-lg" | "display-xl";
  className?: string;
}

/** A section heading whose words rise into place when it arrives. */
const Rise = ({ children, size = "display-lg", className }: RiseProps) => {
  const still = useReducedMotion();
  if (still) return <h2 className={cn(size, className)}>{children}</h2>;

  return (
    <motion.h2
      className={cn(size, className)}
      initial="below"
      whileInView="in"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ staggerChildren: 0.055 }}
    >
      {children.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {/* The clip leaves room for letters like g and y */}
          <span className="inline-block [clip-path:inset(-0.05em_-0.1em_-0.2em)]">
            <motion.span
              className="inline-block"
              variants={{ below: { y: "125%" }, in: { y: 0 } }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </motion.h2>
  );
};

export default Rise;
