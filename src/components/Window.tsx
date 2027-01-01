import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WindowProps {
  title: string;
  /** Right side of the title bar, such as the tool behind it. */
  note?: string;
  className?: string;
  children: ReactNode;
}

/** An app window, used for the illustrations. */
const Window = ({ title, note, className, children }: WindowProps) => (
  <div
    className={cn(
      "flex flex-col overflow-hidden rounded-[14px] border border-gold/30 bg-midnight text-left shadow-[0_40px_80px_-24px_rgb(var(--midnight)/0.95)]",
      className,
    )}
  >
    <div className="flex h-11 shrink-0 items-center justify-between border-b border-gold/20 bg-navy px-4 text-[15px] leading-none">
      <span className="font-medium">{title}</span>
      {note && <span className="text-gold">{note}</span>}
    </div>
    <div className="min-h-0 flex-1">{children}</div>
  </div>
);

export default Window;
