import { useEffect, useRef, useState } from "react";
import { moreProjects, projects } from "@/data/portfolio";
import ProjectPlate, { ProjectFacts } from "@/components/ProjectPlate";
import { cn } from "@/lib/utils";

export const MoreProjects = () => (
  <div className="mt-[var(--section)]">
    <h2 className="display-md">Also worked on, at RTechnologies</h2>
    <div className="mt-10 grid border-t border-gold/35 md:grid-cols-3">
      {moreProjects.map((project) => (
        <article
          key={project.title}
          className="border-b border-gold/35 py-8 md:border-b-0 md:border-l md:px-8 md:py-10 md:first:border-l-0 md:first:pl-0"
        >
          <h3 className="display-sm text-gilt">{project.title}</h3>
          <p className="mt-3 max-w-[34ch] text-haze">{project.description}</p>
        </article>
      ))}
    </div>
  </div>
);

/** The list of names stays put while the work itself moves past. */
const Projects = () => {
  const [active, setActive] = useState(projects[0].id);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    listRef.current?.querySelectorAll("article").forEach((article) => observer.observe(article));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" className="section bg-midnight">
      <div className="shell">
        <div className="grid gap-x-[clamp(40px,6vw,110px)] gap-y-14 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+3vh)] lg:self-start">
            <h2 className="display-lg">Selected work</h2>
            <p className="mt-6 max-w-[38ch] text-haze">
              Most of this is private company software, so the pictures are illustrations and not screenshots.
            </p>
            <nav aria-label="Projects" className="mt-12 hidden lg:block">
              <ul>
                {projects.map((project) => (
                  <li key={project.id}>
                    <a
                      href={`#${project.id}`}
                      aria-current={active === project.id ? "true" : undefined}
                      className={cn(
                        "display-sm flex min-h-[52px] items-center whitespace-nowrap text-[clamp(1.45rem,1.75vw,1.9rem)] transition-colors duration-500",
                        active === project.id ? "text-gold" : "text-haze hover:text-porcelain",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-px bg-gold transition-[width,margin] duration-700 ease-out",
                          active === project.id ? "mr-4 w-8" : "mr-0 w-0",
                        )}
                      />
                      {project.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div ref={listRef} className="space-y-[clamp(88px,10vw,150px)]">
            {projects.map((project) => (
              <article key={project.id} id={project.id}>
                <ProjectPlate project={project} />
                <h3 className="display-md mt-9">{project.title}</h3>
                <p className="mb-7 mt-2 text-gold">{project.context}</p>
                <ProjectFacts project={project} />
              </article>
            ))}
          </div>
        </div>
        <MoreProjects />
      </div>
    </section>
  );
};

export default Projects;
