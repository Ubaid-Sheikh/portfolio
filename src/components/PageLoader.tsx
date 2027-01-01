import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/portfolio";

const SEEN_KEY = "intro-seen";

const shouldShow = () => {
  try {
    return !sessionStorage.getItem(SEEN_KEY) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

const tag = `<${profile.name} />`;

/** Short intro, shown once per visit: the name is typed as a component. */
const PageLoader = () => {
  const [visible, setVisible] = useState(shouldShow);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "true");
      setVisible(false);
    }, 1250);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-midnight"
          aria-hidden="true"
        >
          <p
            className="typed font-mono text-[clamp(1.5rem,6vw,4rem)] leading-tight text-gold"
            style={{ "--letters": tag.length } as CSSProperties}
          >
            {tag}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
