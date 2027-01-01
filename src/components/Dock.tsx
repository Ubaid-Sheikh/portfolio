import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, FolderGit2, House, Keyboard, Mail, Search, UserRound } from "lucide-react";
import CommandMenu from "@/components/CommandMenu";
import Hint from "@/components/Hint";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", href: "/", icon: House },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Experience", href: "/experience", icon: Briefcase },
  { label: "Skills", href: "/skills", icon: Keyboard },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Contact", href: "/contact", icon: Mail },
];

const itemClass =
  "group relative flex h-11 w-[clamp(40px,11.5vw,44px)] items-center justify-center rounded-[13px] transition-colors duration-200";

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
        className="fixed bottom-3 left-1/2 z-40 flex w-max -translate-x-1/2 items-center gap-0.5 rounded-[18px] border border-ink/10 bg-panel/90 p-1 shadow-[0_14px_36px_-12px_rgb(var(--shadow)/0.35)] backdrop-blur-md sm:bottom-5 lg:bottom-auto lg:left-4 lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:flex-col lg:gap-1"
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
              className={cn(itemClass, active ? "text-white" : "text-slate hover:text-ink")}
            >
              {hovered === href && !active && (
                <motion.span layoutId="dock-hover" transition={spring} className="absolute inset-0 rounded-[13px] bg-line/80" />
              )}
              {active && (
                <motion.span layoutId="dock-active" transition={spring} className="absolute inset-0 rounded-[13px] bg-navy" />
              )}
              <Icon size={19} strokeWidth={1.6} className="relative" aria-hidden="true" />
              <Hint side="dock">{label}</Hint>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          onMouseEnter={() => setHovered("search")}
          aria-label="Search"
          className={cn(itemClass, "text-slate hover:text-ink")}
        >
          {hovered === "search" && (
            <motion.span layoutId="dock-hover" transition={spring} className="absolute inset-0 rounded-[13px] bg-line/80" />
          )}
          <Search size={19} strokeWidth={1.6} className="relative" aria-hidden="true" />
          <Hint side="dock">Search</Hint>
        </button>
      </nav>
      <CommandMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
};

export default Dock;
