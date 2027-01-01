import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Heading from "@/components/Heading";

interface PageLayoutProps {
  wide: string;
  narrow: string;
  intro: string;
  children: ReactNode;
}

const PageLayout = ({ wide, narrow, intro, children }: PageLayoutProps) => (
  <>
    <Navigation />
    <main>
      <header className="sweep-page pb-16 pt-[calc(var(--nav-height)+clamp(64px,11vw,150px))] lg:pb-24">
        <div className="shell">
          <Heading as="h1" wide={wide} narrow={narrow} className="heading-hero" />
          <p className="lead mt-7 text-frost">{intro}</p>
        </div>
      </header>
      {children}
    </main>
    <Footer />
  </>
);

export default PageLayout;
