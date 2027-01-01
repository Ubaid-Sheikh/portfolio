import { useState } from "react";
import { toolGroups, toolUsage } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const Tools = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const used = toolUsage.find((work) => work.label === selected)?.tools;

  return (
    <div>
      <p id="tool-finder" className="font-medium">
        Choose a project to see what it runs on.
      </p>
      <div role="group" aria-labelledby="tool-finder" className="mt-4 flex flex-wrap gap-2.5">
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

      <dl className="mt-12">
        {toolGroups.map((group) => (
          <div key={group.title} className="grid gap-x-16 gap-y-2 border-t border-pine/25 py-6 md:grid-cols-[1fr_3fr]">
            <dt className="pt-1.5 font-medium text-moss">{group.title}</dt>
            <dd className="flex flex-wrap gap-x-7 gap-y-1">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className={cn("title transition-opacity duration-300", used && !used.includes(tool) && "opacity-20")}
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
