import { moreProjects, projects } from "@/data/portfolio";
import Heading from "@/components/Heading";
import ProjectPanel from "@/components/ProjectPanel";

export const MoreProjects = () => (
  <div className="mt-20 grid gap-10 md:grid-cols-3">
    {moreProjects.map((project) => (
      <article key={project.title} className="border-t border-frost/20 pt-5">
        <h3 className="title">{project.title}</h3>
        <p className="mt-2 text-sm font-medium text-link">{project.context}</p>
        <p className="mt-3 max-w-[40ch] text-mist">{project.description}</p>
      </article>
    ))}
  </div>
);

const Projects = () => (
  <section id="work" className="section bg-ink">
    <div className="shell">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
        <Heading wide="Things I've built" narrow="from inboxes to exchanges" />
        <p className="max-w-[38ch] text-mist">
          Most of this is company software, so the pictures here are illustrations and not screenshots.
        </p>
      </div>
      <div className="space-y-8">
        {projects.map((project, i) => (
          <ProjectPanel key={project.id} project={project} stackIndex={i} />
        ))}
      </div>
      <MoreProjects />
    </div>
  </section>
);

export default Projects;
