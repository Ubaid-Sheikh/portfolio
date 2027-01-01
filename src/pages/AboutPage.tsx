import PageLayout from "@/components/PageLayout";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import { profile } from "@/data/portfolio";

const AboutPage = () => (
  <PageLayout
    wide="I'm Ubaidullah"
    narrow="a full stack developer"
    intro={`I work at ${profile.company} and live in ${profile.location}. I like the part of software most people never see: the part that keeps working.`}
  >
    <section className="section on-light bg-frost text-pine">
      <div className="shell">
        <div className="mb-20 grid gap-x-16 gap-y-6 lg:grid-cols-2">
          <h2 className="title max-w-[22ch]">I build the whole path, from the button to the database.</h2>
          <div className="lead space-y-5">
            <p>
              At {profile.company} I build backend services and real-time systems with Node.js, PostgreSQL, Redis and
              RabbitMQ. I also put them into production, on Debian servers behind HAProxy.
            </p>
            <p>
              I work on the front as well. I wrote a webmail interface in React from scratch, and built two iPhone apps
              in Swift when the company's products needed them.
            </p>
            <p>
              Before that I studied cyber security. For my final year project I built TrapShield, a dashboard that
              watches network traffic and filters out attacks.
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
