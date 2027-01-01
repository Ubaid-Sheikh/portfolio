import { toolGroups } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** Outer ring to inner ring. Groups with more tools get more room. */
const rings = ["Infrastructure", "Frontend", "Backend", "Languages", "Data and storage"].map((title, i) => ({
  tools: toolGroups.find((group) => group.title === title)?.tools ?? [],
  radius: 440 - i * 74,
  size: 23 - i,
}));

const CENTER = 500;

/** A full circle that starts at the top, so 50% sits at the bottom. */
const circle = (r: number) =>
  `M ${CENTER} ${CENTER + r} A ${r} ${r} 0 1 1 ${CENTER} ${CENTER - r} A ${r} ${r} 0 1 1 ${CENTER} ${CENTER + r}`;

/** The tools as a dial. Picking a project turns each ring to the tool it used. */
const ToolsDial = ({ used, className }: { used?: string[]; className?: string }) => (
  <svg viewBox="0 0 1000 1000" aria-hidden="true" className={cn("w-full select-none", className)}>
    <circle cx={CENTER} cy={CENTER} r={492} className="fill-midnight/45 stroke-gold" strokeWidth={2.5} />
    {Array.from({ length: 120 }, (_, i) => (
      <line
        key={i}
        x1={CENTER}
        x2={CENTER}
        y1={12}
        y2={i % 10 ? 19 : 28}
        transform={`rotate(${i * 3} ${CENTER} ${CENTER})`}
        className={i % 10 ? "stroke-gold/50" : "stroke-gold"}
        strokeWidth={i % 10 ? 1 : 2.5}
      />
    ))}

    {rings.map(({ tools, radius, size }, ring) => {
      const share = 360 / tools.length;
      const first = used ? tools.findIndex((tool) => used.includes(tool)) : -1;
      const turn = used ? (first < 0 ? ring * 20 : -first * share) : ring * 31;
      return (
        <g key={radius}>
          <circle cx={CENTER} cy={CENTER} r={radius - 30} className="fill-none stroke-gold/35" strokeWidth={1} />
          <g className="dial-ring" style={{ transform: `rotate(${turn}deg)` }}>
            <path id={`dial-ring-${ring}`} d={circle(radius - 7)} fill="none" />
            {tools.map((tool, i) => (
              <g key={tool} transform={`rotate(${i * share} ${CENTER} ${CENTER})`}>
                <text
                  fontSize={size}
                  textAnchor="middle"
                  className={cn(
                    "dial-tool",
                    used?.includes(tool) ? "fill-gold font-semibold" : "fill-porcelain",
                    used && !used.includes(tool) && "opacity-30",
                  )}
                >
                  <textPath href={`#dial-ring-${ring}`} startOffset="50%">
                    {tool}
                  </textPath>
                </text>
                <circle
                  r={3}
                  cx={CENTER}
                  cy={CENTER - radius}
                  transform={`rotate(${share / 2} ${CENTER} ${CENTER})`}
                  className="fill-gold/70"
                />
              </g>
            ))}
          </g>
        </g>
      );
    })}

    {/* Marker at twelve o'clock */}
    <path d={`M ${CENTER - 13} 2 L ${CENTER + 13} 2 L ${CENTER} 34 Z`} className="fill-gilt" />
    {Array.from({ length: 36 }, (_, i) => (
      <ellipse
        key={i}
        cx={CENTER}
        cy={CENTER}
        rx={104}
        ry={38}
        transform={`rotate(${i * 5} ${CENTER} ${CENTER})`}
        className="fill-none stroke-gold/60"
        strokeWidth={0.8}
      />
    ))}
  </svg>
);

export default ToolsDial;
