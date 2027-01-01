import PageLayout from "@/components/PageLayout";
import ProjectPanel from "@/components/ProjectPanel";
import { MoreProjects } from "@/components/Projects";
import Contact from "@/components/Contact";
import { projects } from "@/data/portfolio";

const ProjectsPage = () => (
  <PageLayout
    wide="Projects"
    narrow="in more detail"
    intro="Most of this is company software, so the pictures are illustrations and not screenshots. Ask me and I'll explain how any of it works."
  >
    <section className="pb-[var(--section)] pt-4">
      <div className="shell">
        <div className="space-y-8">
          {projects.map((project) => (
            <ProjectPanel key={project.id} project={project} />
          ))}
        </div>
        <MoreProjects />
      </div>
    </section>
    <Contact />
  </PageLayout>
);

export default ProjectsPage;
