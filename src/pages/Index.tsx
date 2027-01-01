import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Movement from "@/components/Movement";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Tools from "@/components/Tools";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";
import { profile } from "@/data/portfolio";

const Index = () => {
  const [build, setBuild] = useState(false);
  const [ready, setReady] = useState(false);
  const handleDrawn = useCallback(() => setBuild(true), []);
  const handleReady = useCallback(() => setReady(true), []);

  return (
    <>
      <PageLoader onDrawn={handleDrawn} onDone={handleReady} />
      <Navigation />
      <main>
        <Movement build={build} ready={ready} />
        <Projects />

        <section className="section on-light bg-porcelain text-navy">
          <div className="shell">
            <div className="mb-16 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
              <h2 className="display-xl">Experience</h2>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-navy">
                Open my resume
              </a>
            </div>
            <Experience />
          </div>
        </section>

        <section className="section ground-dial">
          <div className="shell">
            <h2 className="display-lg mb-12 lg:mb-16">
              <span className="block">Every tool, </span>
              <span className="block">and where I used it</span>
            </h2>
            <Tools />
          </div>
        </section>

        <section className="section on-light bg-porcelain text-navy">
          <div className="shell">
            <div className="mb-20 grid gap-x-[clamp(40px,7vw,130px)] gap-y-8 lg:grid-cols-[1.25fr_1fr]">
              <h2 className="display-lg max-w-[13ch]">I learned how things break first</h2>
              <div className="lg:pt-3">
                <p className="lead">
                  My degree is in cyber security, and my final year project caught attacks as they happened. I still ask the
                  same questions of everything I build: who can get in, what can go wrong, and how would we know?
                </p>
                <Link to="/about" className="underlined mt-5 inline-flex min-h-[44px] items-center font-semibold text-bronze">
                  More about me
                </Link>
              </div>
            </div>
            <Background />
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;
