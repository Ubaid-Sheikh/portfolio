import PageLayout from "@/components/PageLayout";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { profile } from "@/data/portfolio";

const ExperiencePage = () => (
  <PageLayout
    wide="Experience"
    narrow="from intern to full stack"
    intro="I started as an intern on client projects. Now I build and run products used for email, chat and trading."
  >
    <section className="section on-light bg-frost text-pine">
      <div className="shell">
        <Experience />
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-pine mt-4">
          Open my resume
        </a>
      </div>
    </section>
    <Contact />
  </PageLayout>
);

export default ExperiencePage;
