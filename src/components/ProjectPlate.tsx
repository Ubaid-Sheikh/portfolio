import type { PointerEvent } from "react";
import type { ArtKind, Project } from "@/data/portfolio";
import Engraving, { type Pattern } from "@/components/Engraving";
import ProjectArt from "@/components/art/ProjectArt";

/** Every project gets its own line pattern. */
const engravings: Record<ArtKind, Pattern> = {
  email: "petals",
  chat: "twin",
  exchange: "tide",
  shield: "shield",
};

const lean = (e: PointerEvent<HTMLDivElement>) => {
  if (e.pointerType !== "mouse") return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--lean-x", String(((e.clientX - box.left) / box.width) * 2 - 1));
  e.currentTarget.style.setProperty("--lean-y", String(((e.clientY - box.top) / box.height) * 2 - 1));
};

const rest = (e: PointerEvent<HTMLDivElement>) => {
  e.currentTarget.style.removeProperty("--lean-x");
  e.currentTarget.style.removeProperty("--lean-y");
};

const ProjectPlate = ({ project }: { project: Project }) => (
  <div
    aria-hidden="true"
    onPointerMove={lean}
    onPointerLeave={rest}
    className="ground-plate relative flex min-h-[380px] select-none items-center justify-center overflow-hidden rounded-[14px] p-5 leading-normal ring-1 ring-gold/25 sm:min-h-[520px] sm:p-12"
  >
    <Engraving
      pattern={engravings[project.art]}
      className={
        project.art === "exchange"
          ? "absolute inset-0 h-full w-full opacity-45"
          : "absolute left-1/2 top-1/2 aspect-square w-[max(118%,640px)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-45"
      }
    />
    <div className="plate-art relative flex w-full justify-center">
      <ProjectArt kind={project.art} />
    </div>
  </div>
);

export const ProjectFacts = ({ project }: { project: Project }) => (
  <div className="grid gap-x-12 gap-y-6 xl:grid-cols-2">
    <p className="text-lg leading-relaxed">{project.summary}</p>
    <div>
      <ul className="space-y-2.5 text-haze">
        {project.details.map((detail) => (
          <li key={detail} className="border-b border-haze/20 pb-2.5">
            {detail}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-gold">{project.tools.join(", ")}</p>
    </div>
  </div>
);

export default ProjectPlate;
