import PageLayout from "@/components/PageLayout";
import Tools from "@/components/Tools";
import Contact from "@/components/Contact";

const SkillsPage = () => (
  <PageLayout
    title={["Skills, and where", "I used them"]}
    intro="I work across the whole stack: the interface, the services behind it, and the servers they run on."
    engraving="orbit"
  >
    <section className="section ground-dial">
      <div className="shell">
        <Tools />
      </div>
    </section>
    <Contact />
  </PageLayout>
);

export default SkillsPage;
