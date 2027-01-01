import { cn } from "@/lib/utils";

const rules: [RegExp, string][] = [
  [/^"[^"]*"/, "text-gold"],
  [/^\/\/.*/, "text-haze/70"],
  [/^(const|await|async|import|from|throw|new|return|export)\b/, "text-sky"],
  [/^[A-Za-z_]\w*(?=\()/, "text-gilt"],
  [/^[A-Za-z_]\w*(?=:)/, "text-porcelain"],
  [/^[A-Za-z_]\w*/, "text-porcelain"],
  [/^\d+/, "text-gold"],
  [/^\s+/, ""],
  [/^[^\sA-Za-z_"\d]/, "text-haze"],
];

/** Splits one line of TypeScript into coloured pieces. */
const highlight = (line: string) => {
  const pieces: { text: string; color: string }[] = [];
  let rest = line;
  while (rest) {
    const [pattern, color] = rules.find(([rule]) => rule.test(rest)) ?? [/^./, "text-haze"];
    const text = rest.match(pattern)![0];
    pieces.push({ text, color });
    rest = rest.slice(text.length);
  }
  return pieces;
};

const Code = ({ code, className }: { code: string; className?: string }) => (
  <pre className={cn("overflow-hidden font-mono leading-[1.75]", className)}>
    {code.split("\n").map((line, i) => (
      <div key={i} className="flex">
        <span className="w-[2.6em] shrink-0 select-none text-haze/45">{i + 1}</span>
        <code className="whitespace-pre">
          {highlight(line).map(({ text, color }, j) => (
            <span key={j} className={color}>
              {text}
            </span>
          ))}
        </code>
      </div>
    ))}
  </pre>
);

export default Code;
