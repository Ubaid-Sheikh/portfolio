import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const sides = {
  /** Above the dock on small screens, beside it on wide ones. */
  dock: "bottom-full mb-4 translate-y-2 lg:bottom-auto lg:left-full lg:top-1/2 lg:mb-0 lg:ml-4 lg:!-translate-y-1/2 lg:-translate-x-2 lg:group-focus-visible:translate-x-0 lg:[@media(hover:hover)]:group-hover:translate-x-0",
  below: "top-full mt-2 -translate-y-2",
};

/** The name of an icon. Slides out on hover or keyboard focus. Needs a parent with `group relative`. */
const Hint = ({ side, children }: { side: keyof typeof sides; children: ReactNode }) => (
  <span
    aria-hidden="true"
    className={cn(
      "tag pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 scale-90 !rounded-[10px] bg-navy opacity-0 ring-1 ring-white/50 transition-[opacity,transform] duration-200 ease-out group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100",
      sides[side],
    )}
  >
    {children}
  </span>
);

export default Hint;
