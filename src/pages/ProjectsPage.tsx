import PageLayout from "@/components/PageLayout";
import ProjectPlate, { ProjectFacts } from "@/components/ProjectPlate";
import { MoreProjects } from "@/components/Projects";
import Contact from "@/components/Contact";
import { moreProjects, projects } from "@/data/portfolio";

const code = `const projects = [
${projects.map((project) => `  "${project.title}",`).join("\n")}
${moreProjects.map((project) => `  "${project.title}",`).join("\n")}
];`;

const ProjectsPage = () => (
  <PageLayout
    title={["Projects"]}
    intro="Most of this is private company software, so the pictures are illustrations and not screenshots. Ask me and I'll explain how any of it works."
    file="projects.ts"
    code={code}
  >
    <section className="section bg-midnight">
      <div className="shell">
        <div className="space-y-[var(--section)]">
          {projects.map((project) => (
            <article key={project.id} id={project.id}>
              <ProjectPlate project={project} />
              <div className="mt-10 grid gap-x-[clamp(40px,6vw,110px)] gap-y-7 lg:grid-cols-[1fr_1.7fr]">
                <div>
                  <h2 className="display-md">{project.title}</h2>
                  <p className="mt-3 text-gold">{project.context}</p>
                </div>
                <ProjectFacts project={project} />
              </div>
            </article>
          ))}
        </div>
        <MoreProjects />
      </div>
    </section>
    <Contact />
  </PageLayout>
);

export default ProjectsPage;
