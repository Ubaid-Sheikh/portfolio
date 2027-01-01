import PageLayout from "@/components/PageLayout";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Rise from "@/components/motion/Rise";
import { education, languages, profile } from "@/data/portfolio";
import { list } from "@/lib/utils";

const code = `const ubaidullah = {
  role: "${profile.role}",
  company: "${profile.company}",
  city: "${profile.location}",
  studied: "${education.degree}",
  speaks: ${list(languages)},
};`;

const AboutPage = () => (
  <PageLayout
    title="I'm Ubaidullah"
    intro={`A full stack developer at ${profile.company}, living in ${profile.location}. I like the part of software most people never see: the part that keeps working.`}
    file="ubaidullah.ts"
    code={code}
  >
    <section className="section">
      <div className="shell">
        <div className="mb-[var(--section)] grid gap-x-[clamp(40px,7vw,130px)] gap-y-8 lg:grid-cols-[1.25fr_1fr]">
          <Rise className="max-w-[13ch]">I build the whole path, from the button to the database</Rise>
          <div className="lead space-y-5 lg:pt-3">
            <p>
              At {profile.company} I build backend services and real-time systems with Node.js, Python, PostgreSQL,
              Redis and RabbitMQ. I also run them in production on Debian servers, with a backup ready to take over.
            </p>
            <p>
              I work on the front as well. I wrote a webmail interface in React from scratch, and built two iPhone apps in
              Swift when the company's products needed them.
            </p>
            <p>
              Before that I studied cyber security. For my final year project I built TrapShield, a dashboard that watches
              network traffic and filters out attacks. I use the same thinking at work, to protect the admin portal and the
              sign-in.
            </p>
          </div>
        </div>
        <Background />
      </div>
    </section>
    <Contact />
  </PageLayout>
);

export default AboutPage;
