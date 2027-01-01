import { Link } from "react-router-dom";
import { Github, Instagram, Linkedin, Moon, Sun } from "lucide-react";
import Hint from "@/components/Hint";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { profile } from "@/data/portfolio";
import { useThemeSwitch } from "@/lib/theme";
import { cn } from "@/lib/utils";

const socials = [
  { label: "WhatsApp", href: profile.whatsapp, icon: WhatsAppIcon },
  { label: "Instagram", href: profile.instagram, icon: Instagram },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  // The smallest phones have no room for it. It is in the footer too.
  { label: "GitHub", href: profile.github, icon: Github, className: "max-[359px]:hidden" },
];

const iconClass =
  "group relative flex h-11 w-10 items-center justify-center rounded-[13px] text-slate transition-colors duration-200 hover:bg-line/80 hover:text-ink sm:w-11";

/** Top of every page: my links and the theme button on the left, Open to Work on the right. */
const TopBar = () => {
  const { dark, change } = useThemeSwitch();
  const ThemeIcon = dark ? Sun : Moon;
  const themeLabel = dark ? "Light theme" : "Dark theme";

  return (
    <div className="absolute inset-x-[var(--gutter)] top-4 z-30 flex items-center justify-between lg:left-[76px] lg:right-[2.5%]">
      <div data-cursor="" className="-ml-2.5 flex items-center lg:ml-0">
        {socials.map(({ label, href, icon: Icon, className }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={cn(iconClass, className)}>
            <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
            <Hint side="below">{label}</Hint>
          </a>
        ))}
        <span className="mx-1.5 hidden h-5 w-px bg-ink/20 sm:block" />
        <button type="button" aria-label={themeLabel} onClick={(e) => change(e.currentTarget)} className={iconClass}>
          <ThemeIcon size={19} strokeWidth={1.6} aria-hidden="true" />
          <Hint side="below">{themeLabel}</Hint>
        </button>
      </div>
      <Link
        to="/contact"
        data-cursor="Write to me"
        className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-[14px_4px_14px_14px] bg-teal px-3.5 font-semibold text-white transition-colors duration-200 hover:bg-navy focus-visible:rounded-[14px_4px_14px_14px] max-sm:text-[15px] sm:px-5"
      >
        Open to Work
      </Link>
    </div>
  );
};

export default TopBar;
