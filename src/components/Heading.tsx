import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  wide: string;
  narrow: string;
  as?: "h1" | "h2";
  className?: string;
}

/** Two-line heading. The wide line opens up once, when it enters the screen. */
const Heading = ({ wide, narrow, as: Tag = "h2", className }: HeadingProps) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOpen(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-open={open} className={cn("heading", className)}>
      <span className="heading-wide">{wide} </span>
      <span className="heading-narrow">{narrow}</span>
    </Tag>
  );
};

export default Heading;
