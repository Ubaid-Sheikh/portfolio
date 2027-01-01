import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import Heading from "@/components/Heading";
import Experience from "@/components/Experience";
import Tools from "@/components/Tools";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";

const Index = () => (
  <>
    <PageLoader />
    <Navigation />
    <main>
      <Journey />
      <Projects />

      <div className="on-light bg-frost text-pine">
        <section className="section">
          <div className="shell">
            <Heading wide="Where I've worked" narrow="and what I did there" className="mb-14" />
            <Experience />
          </div>
        </section>

        <section className="pb-[var(--section)]">
          <div className="shell">
            <Heading wide="The tools" narrow="behind the work" className="mb-10" />
            <Tools />
          </div>
        </section>

        <section className="pb-[var(--section)]">
          <div className="shell">
            <div className="mb-14 grid gap-x-16 gap-y-8 lg:grid-cols-2">
              <Heading wide="I studied security" narrow="before I shipped servers" />
              <div>
                <p className="lead">
                  My degree is in cyber security, and my final year project was about catching attacks as they happen. I
                  bring that habit to everything I build: who can get in, what can go wrong, and how we would know.
                </p>
                <Link to="/about" className="underlined mt-5 inline-flex min-h-[44px] items-center font-semibold">
                  More about me
                </Link>
              </div>
            </div>
            <Background />
          </div>
        </section>
      </div>

      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
