import PageLayout from "@/components/PageLayout";
import Tools from "@/components/Tools";
import Contact from "@/components/Contact";

const SkillsPage = () => (
  <PageLayout
    wide="Skills"
    narrow="and where I used them"
    intro="I work across the whole stack: the interface, the services behind it, and the servers they run on."
  >
    <section className="section on-light bg-frost text-pine">
      <div className="shell">
        <Tools />
      </div>
    </section>
    <Contact />
  </PageLayout>
);

export default SkillsPage;
