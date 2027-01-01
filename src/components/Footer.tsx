import { profile } from "@/data/portfolio";

const links = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Resume", href: profile.resume },
];

const Footer = () => (
  <footer className="bg-ink py-8">
    <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-3 text-sm text-mist">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className="flex flex-wrap gap-x-7">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underlined inline-flex min-h-[44px] items-center hover:text-frost"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
