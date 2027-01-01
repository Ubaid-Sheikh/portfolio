import { profile } from "@/data/portfolio";

const links = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Instagram", href: profile.instagram },
  { label: "WhatsApp", href: profile.whatsapp },
  { label: "Resume", href: profile.resume },
];

const Footer = () => (
  // The extra space keeps the dock off the last line on small screens.
  <footer className="bg-white pb-28 pt-9 lg:pb-9">
    <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
      <p className="text-slate">
        © {new Date().getFullYear()} {profile.name}, {profile.location}
      </p>
      <ul className="flex flex-wrap gap-x-8">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-[44px] items-center">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
