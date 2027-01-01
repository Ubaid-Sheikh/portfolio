import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[var(--nav-height)] border-b transition-colors duration-300",
        scrolled ? "border-frost/10 bg-ink" : "border-transparent",
      )}
    >
      <div className="shell flex h-full items-center justify-between gap-6">
        <Link to="/" className="inline-flex min-h-[44px] items-center text-xl font-bold [font-stretch:115%]">
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "inline-flex min-h-[44px] items-center border-b-2 font-medium transition-colors hover:text-link",
                  isActive ? "border-link text-link" : "border-transparent",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-quiet !min-h-[44px]">
            Resume
          </a>
        </nav>

        <Sheet>
          <SheetTrigger className="-mr-2 inline-flex h-12 w-12 items-center justify-center rounded-lg lg:hidden" aria-label="Open menu">
            <Menu size={26} />
          </SheetTrigger>
          <SheetContent side="right" className="w-full border-frost/10 bg-pine p-7 sm:max-w-sm">
            <SheetTitle className="text-xl font-bold text-frost">{profile.name}</SheetTitle>
            <SheetDescription className="sr-only">Site pages</SheetDescription>
            <nav aria-label="Main" className="mt-10 flex flex-col">
              {navItems.map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link to={item.href} className="title border-b border-frost/15 py-4 transition-colors hover:text-link">
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-signal mt-8 w-full">
              Open resume
            </a>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navigation;
