import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Title from "@/components/Title";
import Engraving, { type Pattern } from "@/components/Engraving";

interface PageLayoutProps {
  title: string[];
  intro: string;
  engraving: Pattern;
  children: ReactNode;
}

const PageLayout = ({ title, intro, engraving, children }: PageLayoutProps) => (
  <>
    <Navigation />
    <main>
      <header className="ground-page relative flex min-h-[min(74svh,760px)] items-end overflow-hidden">
        <Engraving
          pattern={engraving}
          className="absolute -right-[34%] top-[2%] aspect-square w-[108%] opacity-55 sm:-right-[12%] sm:top-1/2 sm:w-[min(66vw,980px)] sm:-translate-y-1/2"
        />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-midnight to-transparent" />
        <div className="shell relative pb-16 pt-[calc(var(--nav-height)+72px)] lg:pb-24">
          <Title lines={title} />
          <p className="lead mt-7">{intro}</p>
        </div>
      </header>
      {children}
    </main>
    <Footer />
  </>
);

export default PageLayout;
