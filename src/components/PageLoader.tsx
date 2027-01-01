import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/portfolio";
import Engraving from "@/components/Engraving";

const SEEN_KEY = "intro-seen";

const shouldShow = () => {
  try {
    return !sessionStorage.getItem(SEEN_KEY) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

interface PageLoaderProps {
  /** The engraving is finished, so heavy work no longer disturbs it. */
  onDrawn: () => void;
  onDone: () => void;
}

/** Short intro, shown once per visit: a dial engraves itself around the name. */
const PageLoader = ({ onDrawn, onDone }: PageLoaderProps) => {
  const [visible, setVisible] = useState(shouldShow);

  useEffect(() => {
    if (!visible) {
      onDrawn();
      onDone();
      return;
    }
    const drawn = setTimeout(onDrawn, 1250);
    const timer = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "true");
      setVisible(false);
    }, 1500);
    return () => {
      clearTimeout(drawn);
      clearTimeout(timer);
    };
  }, [visible, onDrawn, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-midnight"
          aria-hidden="true"
        >
          <motion.div
            exit={{ scale: 1.35 }}
            transition={{ duration: 0.6, ease: [0.5, 0, 0.9, 0.5] }}
            className="relative flex aspect-square w-[min(88vw,76svh)] items-center justify-center"
          >
            <Engraving pattern="rosette" duration={1.25} className="absolute inset-0 h-full w-full" />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="display-md relative"
            >
              {profile.name}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
