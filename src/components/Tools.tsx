import { useState } from "react";
import { toolGroups, toolUsage } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const Tools = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const used = toolUsage.find((work) => work.label === selected)?.tools;

  return (
    <div>
      <p id="tool-finder" className="text-lg">
        Choose a project to see what it runs on.
      </p>
      <div role="group" aria-labelledby="tool-finder" className="mt-5 flex flex-wrap gap-2.5">
        {toolUsage.map(({ label }) => (
          <button
            key={label}
            type="button"
            className="chip"
            aria-pressed={selected === label}
            onClick={() => setSelected(selected === label ? null : label)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {used && `${selected} uses ${used.join(", ")}`}
      </p>

      <dl className="mt-14">
        {toolGroups.map((group) => (
          <div key={group.title} className="grid gap-x-16 gap-y-3 border-t border-gold/30 py-7 md:grid-cols-[1fr_3.4fr] lg:py-9">
            <dt className="text-gold md:pt-2">{group.title}</dt>
            <dd className="flex flex-wrap gap-x-9 gap-y-2">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className={cn(
                    "display-sm transition-[opacity,color] duration-500",
                    used && (used.includes(tool) ? "text-gold" : "opacity-25"),
                  )}
                >
                  {tool}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default Tools;
