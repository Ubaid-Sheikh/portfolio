import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import Hero from "@/components/home/Hero";
import Projects from "@/components/home/Projects";
import System from "@/components/home/System";
import Experience from "@/components/Experience";
import Tools from "@/components/Tools";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";
import Rise from "@/components/motion/Rise";
import { profile } from "@/data/portfolio";

const Index = () => {
  const [ready, setReady] = useState(false);
  const handleDone = useCallback(() => setReady(true), []);

  return (
    <>
      <PageLoader onDone={handleDone} />
      <main className="sheet">
        <Hero ready={ready} />
        <Projects />
        <System />

        <section className="section">
          <div className="shell">
            <div className="mb-16 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 lg:mb-24">
              <Rise>Where I've worked</Rise>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                Open my resume
              </a>
            </div>
            <Experience />
          </div>
        </section>

        <section className="pb-[var(--section)]">
          <div className="shell">
            <Rise className="mb-6">Tools I use</Rise>
            <Tools />
          </div>
        </section>

        <section className="pb-[var(--section)]">
          <div className="shell">
            <div className="mb-14 grid gap-x-16 gap-y-6 lg:grid-cols-[1.2fr_1fr]">
              <Rise className="max-w-[14ch]">I studied how software gets attacked</Rise>
              <div className="lg:pt-2">
                <p className="lead">
                  My degree is in cyber security, and my final year project caught attacks as they happened. I still ask the
                  same questions of everything I build: who can get in, what can go wrong, and how would we know?
                </p>
                <Link to="/about" className="link mt-4 inline-flex min-h-[44px] items-center">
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
