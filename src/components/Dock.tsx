import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Command, FolderGit2, House, Keyboard, Mail, UserRound } from "lucide-react";
import CommandMenu from "@/components/CommandMenu";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", href: "/", icon: House },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Experience", href: "/experience", icon: Briefcase },
  { label: "Skills", href: "/skills", icon: Keyboard },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Contact", href: "/contact", icon: Mail },
];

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
        className="fixed bottom-3 left-1/2 z-40 flex w-max max-w-[calc(100vw-16px)] -translate-x-1/2 items-center rounded-[20px] border border-navy/15 bg-white/90 p-1.5 shadow-[0_18px_44px_-12px_rgb(var(--navy)/0.42)] backdrop-blur-md sm:bottom-5 lg:bottom-auto lg:left-3 lg:top-1/2 lg:w-[84px] lg:-translate-y-1/2 lg:translate-x-0 lg:flex-col lg:items-stretch lg:gap-0.5 xl:left-4"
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
              className={cn(
                "relative flex h-12 min-w-[clamp(40px,12.6vw,48px)] items-center justify-center gap-2 rounded-[14px] px-2.5 font-semibold transition-colors duration-200 md:px-4 lg:h-[60px] lg:flex-col lg:gap-1 lg:px-0",
                active ? "text-white" : "text-slate hover:text-navy",
              )}
            >
              {hovered === href && !active && (
                <motion.span layoutId="dock-hover" transition={spring} className="absolute inset-0 rounded-[14px] bg-line/80" />
              )}
              {active && (
                <motion.span layoutId="dock-active" transition={spring} className="absolute inset-0 rounded-[14px] bg-navy" />
              )}
              <Icon size={20} strokeWidth={1.9} className="relative shrink-0" aria-hidden="true" />
              <span className={cn("relative text-[15px] lg:text-[13px] lg:leading-none", active ? "hidden min-[420px]:inline" : "hidden md:inline")}>{label}</span>
            </Link>
          );
        })}
        <span className="mx-1.5 hidden h-7 w-px bg-navy/15 sm:block lg:mx-3 lg:my-1 lg:h-px lg:w-auto" />
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open quick menu"
          className="flex h-12 min-w-[clamp(40px,12.6vw,48px)] items-center justify-center gap-1 rounded-[14px] px-2.5 font-semibold text-teal transition-colors hover:bg-teal hover:text-white"
        >
          <Command size={19} strokeWidth={1.9} aria-hidden="true" />
          <span className="hidden text-[15px] md:inline">K</span>
        </button>
      </nav>
      <CommandMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
};

export default Dock;
