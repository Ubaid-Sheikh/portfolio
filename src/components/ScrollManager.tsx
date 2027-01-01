import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { glideTo, jumpTo, startSmoothScroll } from "@/lib/scroll";

/** Smooth scrolling, and the right starting place on every page. */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef<string | null>(null);

  useEffect(startSmoothScroll, []);

  useEffect(() => {
    const target = (hash && document.getElementById(hash.slice(1))) || 0;
    // A link to the page you are already on glides. A new page starts in place.
    if (lastPath.current === pathname) glideTo(target);
    else jumpTo(target);
    lastPath.current = pathname;
  }, [pathname, hash, key]);

  return null;
};

export default ScrollManager;
