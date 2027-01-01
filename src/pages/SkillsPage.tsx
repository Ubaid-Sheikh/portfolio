import PageLayout from "@/components/PageLayout";
import Tools from "@/components/Tools";
import Contact from "@/components/Contact";

const code = `const stack = {
  interface: ["React.js", "Next.js", "Tailwind CSS"],
  services: ["Node.js", "Express.js", "Python"],
  live: ["WebSockets", "LiveKit"],
  queue: ["RabbitMQ"],
  data: ["PostgreSQL", "MongoDB", "Redis"],
  servers: ["Debian", "Docker", "HAProxy"],
  mail: ["Postfix", "Dovecot"],
  security: ["mTLS", "nftables", "Fail2ban"],
};`;

const SkillsPage = () => (
  <PageLayout
    title="Skills"
    intro="I work across the whole stack: the interface, the services behind it, and the servers they run on."
    file="stack.ts"
    code={code}
  >
    <section className="section">
      <div className="shell">
        <Tools />
      </div>
    </section>
    <Contact />
  </PageLayout>
);

export default SkillsPage;
