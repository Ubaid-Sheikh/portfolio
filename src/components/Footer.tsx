import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, FileText, Github, Instagram, Linkedin } from "lucide-react";
import BigName from "@/components/BigName";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { profile, projects } from "@/data/portfolio";
import { glideTo } from "@/lib/scroll";

const pages = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const links = [
  { label: "WhatsApp", href: profile.whatsapp, icon: WhatsAppIcon },
  { label: "Instagram", href: profile.instagram, icon: Instagram },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "Resume", href: profile.resume, icon: FileText },
];

const readTime = () =>
  new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Karachi", hour: "numeric", minute: "2-digit" }).format(new Date());

/** The time where I am, so visitors know when to expect a reply. */
const LocalTime = () => {
  const [time, setTime] = useState(readTime);
  useEffect(() => {
    const timer = setInterval(() => setTime(readTime()), 10_000);
    return () => clearInterval(timer);
  }, []);
  return <span className="whitespace-nowrap tabular-nums">{time}</span>;
};

const Column = ({ title, className, children }: { title: string; className?: string; children: ReactNode }) => (
  <div className={className}>
    <h2 className="text-base font-semibold text-white/65 [font-family:inherit]">{title}</h2>
    <ul className="mt-2">{children}</ul>
  </div>
);

/** On wide screens the page lifts away like a curtain and uncovers the footer. */
const Footer = () => (
  <footer
    className="uncover on-dark bg-navy text-white"
    // While covered, links here can still get keyboard focus, so bring them into view.
    onFocus={(e) => {
      if (e.target.matches(":focus-visible")) glideTo(document.documentElement.scrollHeight);
    }}
  >
    <div className="shell flex flex-col gap-14 pb-28 pt-16 lg:gap-16 lg:pb-8 lg:pt-20">
      <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-[1.7fr_1fr_1.5fr_1fr]">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <p className="display-md max-w-[15ch] font-display">Open to Work, and to a good idea</p>
          <p className="mt-4 max-w-[32ch] text-white/75">
            It's <LocalTime /> here in {profile.location}.
          </p>
          <a href={`mailto:${profile.email}`} className="foot-link mt-3 font-semibold">
            <span>{profile.email}</span>
          </a>
        </div>
        <Column title="Pages">
          {pages.map(({ label, href }) => (
            <li key={href}>
              <Link to={href} className="foot-link">
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </Column>
        <Column title="Projects" className="max-md:order-last max-md:col-span-2">
          {projects.map(({ id, title }) => (
            <li key={id}>
              <Link to={`/projects#${id}`} className="foot-link">
                <span>{title}</span>
              </Link>
            </li>
          ))}
        </Column>
        <Column title="Find me">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="foot-link">
                <Icon size={18} className="shrink-0 text-white/65" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </Column>
      </div>

      <BigName />

      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-white/20 pt-6">
        <p className="text-white/75">
          © {new Date().getFullYear()} {profile.name}. Built with React and TypeScript.
        </p>
        <button type="button" onClick={() => glideTo(0)} className="foot-link group font-semibold">
          <span>Back to top</span>
          <ArrowUp size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-1" />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
