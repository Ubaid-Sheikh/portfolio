import { useEffect, useState } from "react";
import { Check, Copy, Instagram, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { profile } from "@/data/portfolio";
import { copyEmail } from "@/lib/copyEmail";

const links = [
  { label: "WhatsApp", value: "Message me", href: profile.whatsapp, icon: WhatsAppIcon, newTab: true },
  { label: "Instagram", value: profile.instagramName, href: profile.instagram, icon: Instagram, newTab: true },
  { label: "Call", value: profile.phone, href: profile.phoneHref, icon: Phone, newTab: false },
];

const cell =
  "group flex min-h-[76px] w-full items-center gap-4 px-5 py-4 text-left transition-colors duration-300 hover:bg-white hover:text-navy focus-visible:-outline-offset-4 lg:min-h-[168px] lg:flex-col lg:items-start lg:justify-between lg:p-6";
const sign = "h-6 w-6 shrink-0 transition-[color,transform] duration-300 group-hover:scale-110 group-hover:text-teal lg:h-8 lg:w-8";

const Text = ({ label, value }: { label: string; value: string }) => (
  <span className="min-w-0">
    <span className="block text-white/80 transition-colors duration-300 group-hover:text-slate">{label}</span>
    <span className="block text-lg font-semibold leading-snug [overflow-wrap:anywhere]">{value}</span>
  </span>
);

/** The direct ways to reach me. */
const Channels = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    if (await copyEmail()) setCopied(true);
    else window.location.href = `mailto:${profile.email}`;
  };
  const CopyIcon = copied ? Check : Copy;

  return (
    <ul className="grid overflow-hidden rounded-[20px] border border-white/35 max-lg:divide-y max-lg:divide-white/35 lg:grid-cols-[1fr_1fr_1.1fr_1.5fr] lg:divide-x lg:divide-white/35">
      {links.map(({ label, value, href, icon: Icon, newTab }) => (
        <li key={label} className="flex">
          <a href={href} className={cell} data-cursor="" {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}>
            <Icon className={sign} strokeWidth={1.6} aria-hidden="true" />
            <Text label={label} value={value} />
          </a>
        </li>
      ))}
      <li className="flex">
        <button type="button" onClick={copy} className={cell} data-cursor="">
          <CopyIcon className={sign} strokeWidth={1.6} aria-hidden="true" />
          <span role="status" className="contents">
            <Text label={copied ? "Email copied" : "Copy my email"} value={profile.email} />
          </span>
        </button>
      </li>
    </ul>
  );
};

export default Channels;
