import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, FolderGit2, House, Instagram, Keyboard, Mail, Search, UserRound } from "lucide-react";
import CommandMenu from "@/components/CommandMenu";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", href: "/", icon: House },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Experience", href: "/experience", icon: Briefcase },
  { label: "Skills", href: "/skills", icon: Keyboard },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Contact", href: "/contact", icon: Mail },
];

const chats = [
  { label: "WhatsApp", href: profile.whatsapp, icon: WhatsAppIcon },
  { label: "Instagram", href: profile.instagram, icon: Instagram },
];

/** The name of an icon. Slides out on hover or keyboard focus. */
const Name = ({ children }: { children: ReactNode }) => (
  <span
    aria-hidden="true"
    className="tag pointer-events-none absolute bottom-full left-1/2 mb-4 -translate-x-1/2 translate-y-2 scale-90 bg-navy ring-1 ring-white/50 !rounded-[10px] opacity-0 transition-[opacity,transform] duration-200 ease-out group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100 lg:bottom-auto lg:left-full lg:top-1/2 lg:mb-0 lg:ml-4 lg:!-translate-y-1/2 lg:-translate-x-2 lg:group-focus-visible:translate-x-0 lg:[@media(hover:hover)]:group-hover:translate-x-0"
  >
    {children}
  </span>
);

const itemClass =
  "group relative flex h-11 w-[clamp(32px,10.2vw,44px)] items-center justify-center rounded-[13px] transition-colors duration-200";

/** Floating toolbar: down the left side on wide screens, along the bottom on small ones. */
const Dock = () => {
  const { pathname } = useLocation();
  const still = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const toggle = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      setMenuOpen((open) => !open);
    };
    window.addEventListener("keydown", toggle);
    return () => window.removeEventListener("keydown", toggle);
  }, []);

  const spring = still ? { duration: 0 } : { type: "spring" as const, stiffness: 480, damping: 36 };

  return (
    <>
      <nav
        aria-label="Main"
        onMouseLeave={() => setHovered(null)}
        className="fixed bottom-3 left-1/2 z-40 flex w-max -translate-x-1/2 items-center gap-0.5 rounded-[18px] border border-navy/10 bg-white/90 p-1 shadow-[0_14px_36px_-12px_rgb(var(--navy)/0.35)] backdrop-blur-md sm:bottom-5 lg:bottom-auto lg:left-4 lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:flex-col lg:gap-1"
      >
        {items.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              to={href}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              onMouseEnter={() => setHovered(href)}
              className={cn(itemClass, active ? "text-white" : "text-slate hover:text-navy")}
            >
              {hovered === href && !active && (
                <motion.span layoutId="dock-hover" transition={spring} className="absolute inset-0 rounded-[13px] bg-line/80" />
              )}
              {active && (
                <motion.span layoutId="dock-active" transition={spring} className="absolute inset-0 rounded-[13px] bg-navy" />
              )}
              <Icon size={19} strokeWidth={1.6} className="relative" aria-hidden="true" />
              <Name>{label}</Name>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          onMouseEnter={() => setHovered("search")}
          aria-label="Search"
          className={cn(itemClass, "text-slate hover:text-navy max-sm:hidden")}
        >
          {hovered === "search" && (
            <motion.span layoutId="dock-hover" transition={spring} className="absolute inset-0 rounded-[13px] bg-line/80" />
          )}
          <Search size={19} strokeWidth={1.6} className="relative" aria-hidden="true" />
          <Name>Search</Name>
        </button>
        <span className="mx-1 h-6 w-px bg-navy/15 lg:mx-0 lg:my-1 lg:h-px lg:w-6" />
        {chats.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            onMouseEnter={() => setHovered(label)}
            className={cn(itemClass, "text-teal")}
          >
            {hovered === label && (
              <motion.span layoutId="dock-hover" transition={spring} className="absolute inset-0 rounded-[13px] bg-line/80" />
            )}
            <Icon size={19} strokeWidth={1.6} className="relative" aria-hidden="true" />
            <Name>{label}</Name>
          </a>
        ))}
      </nav>
      <CommandMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
};

export default Dock;
