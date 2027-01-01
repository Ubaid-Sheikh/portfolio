import type { PointerEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Rise from "@/components/motion/Rise";
import { float } from "@/components/motion/float";
import MoreProjects from "@/components/MoreProjects";
import ProjectArt from "@/components/art/ProjectArt";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const light = (e: PointerEvent<HTMLElement>) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
};

const Card = motion.create(Link);

/** Wide, narrow, narrow, wide. */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

const Projects = () => (
  <section id="work" className="section">
    <div className="shell">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 lg:mb-16">
        <Rise>Things I've built</Rise>
        <p className="max-w-[40ch] text-slate">
          Most of this is private company software, so the pictures are illustrations and not screenshots.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {projects.map((project, i) => (
          <Card
            key={project.id}
            {...float(i % 2)}
            to={`/projects#${project.id}`}
            onPointerMove={light}
            data-cursor="Open project"
            className={cn("spot group focus-visible:rounded-[24px]", spans[i])}
          >
            <article className="relative flex h-full flex-col overflow-hidden rounded-[22.5px] bg-panel">
              <ProjectArt kind={project.art} className="h-[380px] sm:h-[460px] [&>*>*]:transition-transform [&>*>*]:duration-500 group-hover:[&>*>*]:-translate-y-2" />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="display-md flex items-start justify-between gap-4">
                  {project.title}
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="mt-1 h-7 w-7 shrink-0 text-teal-ink transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </h3>
                <p className="mt-2 text-slate">{project.context}</p>
                <p className="mt-4 max-w-[58ch]">{project.summary}</p>
              </div>
            </article>
          </Card>
        ))}
      </div>
      <MoreProjects />
    </div>
  </section>
);

export default Projects;
