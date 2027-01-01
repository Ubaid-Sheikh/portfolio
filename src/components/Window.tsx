import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WindowProps {
  title: string;
  /** Right side of the title bar. */
  note?: ReactNode;
  dark?: boolean;
  className?: string;
  children: ReactNode;
}

/** An app window, used for the illustrations. */
const Window = ({ title, note, dark, className, children }: WindowProps) => (
  <div
    className={cn(
      "lifted overflow-hidden rounded-[18px] border text-left",
      dark ? "border-navy bg-navy text-white" : "border-navy/15 bg-white",
      className,
    )}
  >
    <div
      className={cn(
        "flex h-11 items-center justify-between border-b px-4 text-[15px] leading-none",
        dark ? "border-white/15" : "border-line",
      )}
    >
      <span className={cn("font-semibold", !dark && "text-navy")}>{title}</span>
      {note}
    </div>
    {children}
  </div>
);

export default Window;
