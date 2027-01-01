import type { CSSProperties } from "react";

/** Page title, one line at a time. */
const Title = ({ lines, className = "display-xl" }: { lines: string[]; className?: string }) => (
  <h1 className={className}>
    {lines.map((line, i) => (
      <span key={line} className="title-line" style={{ "--line": i } as CSSProperties}>
        <span>{line} </span>
      </span>
    ))}
  </h1>
);

export default Title;
