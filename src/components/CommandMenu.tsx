import { useNavigate } from "react-router-dom";
import { ArrowUpRight, Copy, FileText, FolderGit2, Github, House, Instagram, Keyboard, Linkedin, Briefcase, Mail, Moon, Sun, UserRound } from "lucide-react";
import { toast } from "sonner";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { profile, projects } from "@/data/portfolio";
import { copyEmail } from "@/lib/copyEmail";
import { useThemeSwitch } from "@/lib/theme";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const pages = [
  { label: "Home", href: "/", icon: House },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Experience", href: "/experience", icon: Briefcase },
  { label: "Skills", href: "/skills", icon: Keyboard },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Contact", href: "/contact", icon: Mail },
];

const links = [
  { label: "WhatsApp", href: profile.whatsapp, icon: WhatsAppIcon },
  { label: "Open my resume", href: profile.resume, icon: FileText },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Instagram", href: profile.instagram, icon: Instagram },
];

const CommandMenu = ({ open, onOpenChange }: CommandMenuProps) => {
  const navigate = useNavigate();
  const { dark, change } = useThemeSwitch();
  const ThemeIcon = dark ? Sun : Moon;
  const run = (action: () => void) => () => {
    onOpenChange(false);
    action();
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <DialogTitle className="sr-only">Quick menu</DialogTitle>
      <DialogDescription className="sr-only">Search for a page, a project or a link</DialogDescription>
      <CommandInput placeholder="Where do you want to go?" />
      <CommandList className="max-h-[min(420px,60vh)] pb-2">
        <CommandEmpty>Nothing found. Try "projects" or "email".</CommandEmpty>
        <CommandGroup heading="Pages">
          {pages.map(({ label, href, icon: Icon }) => (
            <CommandItem key={href} value={label} onSelect={run(() => navigate(href))}>
              <Icon className="mr-3 text-teal-ink" /> {label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Projects">
          {projects.map((project) => (
            <CommandItem key={project.id} value={project.title} onSelect={run(() => navigate(`/projects#${project.id}`))}>
              {project.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Get in touch">
          <CommandItem
            value="Copy email"
            onSelect={run(async () => {
              if (await copyEmail()) toast("Email copied");
              else toast(profile.email);
            })}
          >
            <Copy className="mr-3 text-teal-ink" /> Copy my email
          </CommandItem>
          {links.map(({ label, href, icon: Icon }) => (
            <CommandItem key={label} value={label} onSelect={run(() => window.open(href, "_blank", "noopener"))}>
              <Icon className="mr-3 text-teal-ink" /> {label}
              <ArrowUpRight className="ml-auto text-slate" />
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Settings">
          <CommandItem value="Theme dark light" onSelect={run(() => change())}>
            <ThemeIcon className="mr-3 text-teal-ink" /> Use the {dark ? "light" : "dark"} theme
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandMenu;
