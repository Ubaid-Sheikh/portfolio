import { useState } from "react";
import { motion } from "framer-motion";
import { float } from "@/components/motion/float";
import { toolGroups, toolUsage } from "@/data/portfolio";

/** My tools as a keyboard. Choosing a project presses the keys it uses. */
const Tools = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const used = toolUsage.find((work) => work.label === selected)?.tools;

  return (
    <div>
      <p id="tool-finder" className="text-lg">
        Choose a project to see which tools it uses.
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

      <dl className="mt-10 space-y-6 rounded-[28px] border border-navy/15 bg-line/60 p-5 sm:p-8 lg:space-y-4 lg:p-10">
        {toolGroups.map((group, i) => (
          <motion.div key={group.title} {...float(i)} className="grid items-center gap-x-6 gap-y-2.5 lg:grid-cols-[150px_1fr]">
            <dt className="font-semibold text-slate">{group.title}</dt>
            <dd className="flex flex-wrap gap-x-2.5 gap-y-3.5">
              {group.tools.map((tool) => (
                <span key={tool} className="key" data-down={used ? used.includes(tool) : undefined}>
                  {tool}
                </span>
              ))}
            </dd>
          </motion.div>
        ))}
      </dl>
    </div>
  );
};

export default Tools;
