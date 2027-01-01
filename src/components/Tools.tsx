import { useState } from "react";
import { toolGroups, toolUsage } from "@/data/portfolio";
import ToolsDial from "@/components/ToolsDial";
import { cn } from "@/lib/utils";

const Tools = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const used = toolUsage.find((work) => work.label === selected)?.tools;

  return (
    <div className="grid items-center gap-x-[clamp(40px,6vw,110px)] gap-y-12 lg:grid-cols-[1.2fr_1fr]">
      <ToolsDial used={used} className="hidden lg:block" />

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

        <dl className="mt-10">
          {toolGroups.map((group) => (
            <div key={group.title} className="border-t border-gold/30 py-5">
              <dt className="text-gold">{group.title}</dt>
              <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-0.5 text-lg">
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className={cn("transition-opacity duration-500", used && !used.includes(tool) && "opacity-25")}
                  >
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default Tools;
