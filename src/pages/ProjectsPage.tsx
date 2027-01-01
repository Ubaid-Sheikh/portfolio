import PageLayout from "@/components/PageLayout";
import ProjectArt from "@/components/art/ProjectArt";
import MoreProjects from "@/components/MoreProjects";
import Contact from "@/components/Contact";
import { motion } from "framer-motion";
import { float } from "@/components/motion/float";
import { moreProjects, projects } from "@/data/portfolio";

const code = `const projects = [
${[...projects, ...moreProjects].map((project) => `  "${project.title}",`).join("\n")}
];`;

const ProjectsPage = () => (
  <PageLayout
    title="Projects"
    intro="Most of this is private company software, so the pictures are illustrations and not screenshots. Ask me and I'll explain how any of it works."
    file="projects.ts"
    code={code}
  >
    <section className="section">
      <div className="shell">
        <div className="space-y-[var(--section)]">
          {projects.map((project) => (
            <article key={project.id} id={project.id} className="grid gap-x-[clamp(32px,5vw,80px)] gap-y-8 lg:grid-cols-[1.25fr_1fr]">
              <ProjectArt kind={project.art} className="min-h-[400px] rounded-[24px] sm:min-h-[520px] lg:sticky lg:top-8 lg:self-start" />
              <motion.div {...float()} className="lg:py-4">
                <h2 className="display-md !text-[clamp(1.9rem,3.2vw,3rem)]">{project.title}</h2>
                <p className="mt-3 text-slate">{project.context}</p>
                <p className="lead mt-6">{project.summary}</p>
                <ul className="mt-7">
                  {project.details.map((detail) => (
                    <li key={detail} className="border-t border-teal-ink/35 py-3.5">
                      {detail}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools used">
                  {project.tools.map((tool) => (
                    <li key={tool} className="rounded-[9px] bg-line px-3 py-1.5 text-[15px] font-medium text-ink">
                      {tool}
                    </li>
                  ))}
                </ul>
              </motion.div>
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
