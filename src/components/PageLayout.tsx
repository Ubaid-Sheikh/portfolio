import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Frame from "@/components/Frame";
import DotGrid from "@/components/DotGrid";
import OpenToWork from "@/components/OpenToWork";
import Window from "@/components/Window";
import Code from "@/components/Code";

interface PageLayoutProps {
  title: string;
  intro: string;
  /** The page in a few lines of code, shown beside the title on wide screens. */
  file: string;
  code: string;
  children: ReactNode;
}

const PageLayout = ({ title, intro, file, code, children }: PageLayoutProps) => (
  <>
    <main className="sheet">
      <header data-cursor="You" className="relative overflow-hidden border-b border-line">
        <DotGrid />
        <OpenToWork />
        <div className="shell relative grid min-h-[min(68svh,660px)] items-center gap-x-[clamp(40px,5vw,90px)] py-24 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="display-xl !text-[clamp(2.9rem,6.4vw,6.5rem)]">
              <Frame className="-ml-[0.09em]">{title}</Frame>
            </h1>
            <p className="lead mt-8">{intro}</p>
          </div>
          <div aria-hidden="true" className="hidden lg:block">
            <Window title={file} dark note={<span className="text-white/65">TypeScript</span>} className="rotate-2">
              <Code code={code} className="p-5 text-[clamp(12px,1vw,15px)]" />
            </Window>
          </div>
        </div>
      </header>
      {children}
    </main>
    <Footer />
  </>
);

export default PageLayout;
