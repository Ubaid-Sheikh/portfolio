import { cn } from "@/lib/utils";

const rules: [RegExp, string][] = [
  [/^"[^"]*"/, "text-[#99F6E4]"],
  [/^\/\/.*/, "text-white/55"],
  [/^(const|await|async|import|from|throw|new|return|export)\b/, "text-[#93C5FD]"],
  [/^[A-Za-z_]\w*/, "text-white"],
  [/^\d+/, "text-[#99F6E4]"],
  [/^\s+/, ""],
  [/^[^\sA-Za-z_"\d]/, "text-white/65"],
];

/** Splits one line of TypeScript into coloured pieces. */
const highlight = (line: string) => {
  const pieces: { text: string; color: string }[] = [];
  let rest = line;
  while (rest) {
    const [pattern, color] = rules.find(([rule]) => rule.test(rest)) ?? [/^./, "text-white"];
    const text = rest.match(pattern)![0];
    pieces.push({ text, color });
    rest = rest.slice(text.length);
  }
  return pieces;
};

/** Code on a navy ground. */
const Code = ({ code, className }: { code: string; className?: string }) => (
  <pre className={cn("overflow-hidden font-mono leading-[1.75]", className)}>
    {code.split("\n").map((line, i) => (
      <div key={i} className="flex">
        <span className="w-[2.4em] shrink-0 select-none text-white/35">{i + 1}</span>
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
