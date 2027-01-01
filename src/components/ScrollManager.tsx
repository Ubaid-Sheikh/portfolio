import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { jumpTo, startSmoothScroll } from "@/lib/scroll";

/** Smooth scrolling, and the right starting place on every page. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(startSmoothScroll, []);

  useEffect(() => {
    jumpTo((hash && document.getElementById(hash.slice(1))) || 0);
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
