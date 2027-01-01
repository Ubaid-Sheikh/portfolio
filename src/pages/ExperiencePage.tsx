import PageLayout from "@/components/PageLayout";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { experience, profile } from "@/data/portfolio";

const code = `const experience = [
${experience
  .map(
    (job) => `  {
    company: "${job.company}",
    role: "${job.role}",
    when: "${job.period}",
  },`,
  )
  .join("\n")}
];`;

const ExperiencePage = () => (
  <PageLayout
    title={["Experience"]}
    intro="I started as an intern on client projects. Now I build and run products used for email, chat and trading."
    file="experience.ts"
    code={code}
  >
    <section className="section on-light bg-porcelain text-navy">
      <div className="shell">
        <Experience />
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-navy">
          Open my resume
        </a>
      </div>
    </section>
    <Contact />
  </PageLayout>
);

export default ExperiencePage;
