import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Title from "@/components/Title";
import Window from "@/components/Window";
import Code from "@/components/Code";

interface PageLayoutProps {
  title: string[];
  intro: string;
  /** The page in a few lines of code, shown beside the title on wide screens. */
  file: string;
  code: string;
  children: ReactNode;
}

const PageLayout = ({ title, intro, file, code, children }: PageLayoutProps) => (
  <>
    <Navigation />
    <main>
      <header className="ground-page relative flex min-h-[min(70svh,720px)] items-end overflow-hidden">
        <div className="shell relative grid items-center gap-x-[clamp(40px,5vw,90px)] pb-16 pt-[calc(var(--nav-height)+64px)] lg:grid-cols-[1.1fr_1fr] lg:pb-24">
          <div>
            <Title lines={title} className="display-xl" />
            <p className="lead mt-7">{intro}</p>
          </div>
          <div aria-hidden="true" className="hidden [perspective:1600px] lg:block">
            <Window title={file} note="TypeScript" className="[transform:rotateY(-14deg)_rotateX(4deg)]">
              <Code code={code} className="p-6 text-[clamp(13px,1.1vw,16px)]" />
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
