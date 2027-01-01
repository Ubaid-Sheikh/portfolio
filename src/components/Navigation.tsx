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
        scrolled ? "border-gold/25 bg-midnight/[0.99]" : "border-transparent",
      )}
    >
      <div className="shell flex h-full items-center justify-between gap-6">
        <Link to="/" className="display-sm inline-flex min-h-[44px] items-center">
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "inline-flex min-h-[44px] items-center border-b transition-colors duration-300 hover:text-gold",
                  isActive ? "border-gold text-gold" : "border-transparent",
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
          <SheetTrigger className="-mr-2 inline-flex h-12 w-12 items-center justify-center rounded-full lg:hidden" aria-label="Open menu">
            <Menu size={26} strokeWidth={1.5} />
          </SheetTrigger>
          <SheetContent side="right" className="w-full border-gold/25 bg-navy p-7 sm:max-w-sm">
            <SheetTitle className="font-display text-3xl font-normal text-porcelain">{profile.name}</SheetTitle>
            <SheetDescription className="sr-only">Site pages</SheetDescription>
            <nav aria-label="Main" className="mt-10 flex flex-col">
              {navItems.map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link to={item.href} className="display-md border-b border-gold/25 py-4 transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-8 w-full">
              Open resume
            </a>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navigation;
