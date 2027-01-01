import type { CSSProperties } from "react";
import type { Project } from "@/data/portfolio";
import ProjectArt from "@/components/art/ProjectArt";
import { cn } from "@/lib/utils";

interface ProjectPanelProps {
  project: Project;
  /** Position in a sticky stack. Leave out for normal page flow. */
  stackIndex?: number;
}

const ProjectPanel = ({ project, stackIndex }: ProjectPanelProps) => {
  const stacked = stackIndex !== undefined;

  return (
    <article
      id={project.id}
      className={cn("panel grid bg-pine ring-1 ring-frost/10 lg:grid-cols-2", stacked && "stack-panel lg:min-h-[560px]")}
      style={stacked ? ({ "--stack-index": stackIndex } as CSSProperties) : undefined}
    >
      <div className="flex flex-col p-6 sm:p-10 lg:p-12">
        <h3 className="title">{project.title}</h3>
        <p className="mt-2 text-sm font-medium text-link">{project.context}</p>
        <p className="mt-5 max-w-[56ch] text-frost">{project.summary}</p>
        <ul className="mt-5 max-w-[56ch] list-disc space-y-2 pl-5 text-mist marker:text-link">
          {project.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <p className="mt-auto max-w-[56ch] pt-8 text-sm font-medium text-mist">
          <span className="text-frost">Made with </span>
          {project.tools.join(", ")}
        </p>
      </div>
      <ProjectArt kind={project.art} />
    </article>
  );
};

export default ProjectPanel;
