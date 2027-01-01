import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Arrow from "@/components/Arrow";
import { profile } from "@/data/portfolio";

const SEEN_KEY = "intro-seen";

const shouldShow = () => {
  try {
    return !sessionStorage.getItem(SEEN_KEY) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

/** Short intro, once per visit: a cursor pulls a full screen open. */
const PageLoader = ({ onDone }: { onDone: () => void }) => {
  const [visible, setVisible] = useState(shouldShow);

  useEffect(() => {
    if (!visible) {
      onDone();
      return;
    }
    const timer = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "true");
      setVisible(false);
    }, 1150);
    return () => clearTimeout(timer);
  }, [visible, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-intro
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-paper"
          aria-hidden="true"
        >
          <div className="relative">
            <motion.div
              className="overflow-hidden border-2 border-teal-ink"
              initial={{ width: 0, height: 0 }}
              animate={{ width: "min(74vw, 460px)", height: 132 }}
              transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
            >
              <p className="flex h-[128px] w-[min(74vw,456px)] items-center justify-center font-display text-[clamp(2.4rem,11vw,4.75rem)] font-[650] tracking-[-0.045em] text-ink">
                {profile.name}
              </p>
            </motion.div>
            <span className="absolute left-full top-full text-teal-ink">
              <Arrow />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
