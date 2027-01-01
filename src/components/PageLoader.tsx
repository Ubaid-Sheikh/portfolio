import { useEffect, useState } from "react";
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

/** Short intro, shown once per visit. */
const PageLoader = () => {
  const [visible, setVisible] = useState(shouldShow);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "true");
      setVisible(false);
    }, 900);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center bg-pine"
          aria-hidden="true"
        >
          <div className="shell">
            <p className="loader-name whitespace-nowrap text-[clamp(2.5rem,11vw,10rem)] font-bold leading-none tracking-tight">
              {profile.name}
            </p>
            <span className="loader-line mt-6 block h-1 w-full rounded-full bg-signal" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
