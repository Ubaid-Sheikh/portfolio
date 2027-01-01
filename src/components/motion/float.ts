/** Floats an element up as it scrolls into view. Spread onto a motion element. */
export const float = (order = 0) => ({
  initial: { opacity: 0, y: 64 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] as const, delay: order * 0.08 },
});
