import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, Instagram } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Rise from "@/components/motion/Rise";
import Unfold from "@/components/motion/Unfold";
import { profile } from "@/data/portfolio";
import { copyEmail } from "@/lib/copyEmail";

const chats = [
  { label: "WhatsApp", href: profile.whatsapp, icon: WhatsAppIcon },
  { label: "Instagram", href: profile.instagram, icon: Instagram },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <Unfold id="contact" cursor="You" openAt="end end" className="on-dark dots-light bg-teal text-white">
      <div className="shell section">
        <Rise size="display-xl" className="max-w-[9ch] !text-white">Let's build it together</Rise>
        <p className="lead mt-8">Tell me what you're making and where you're stuck. I'll reply by email.</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link to="/contact" className="btn btn-white">
            Write to me
          </Link>
          <button
            type="button"
            onClick={async () => setCopied(await copyEmail())}
            className="btn border border-white/50 hover:border-white hover:bg-white/10"
          >
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            <span role="status">{copied ? "Email copied" : profile.email}</span>
          </button>
          <span className="flex gap-3">
            {chats.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                data-cursor={label}
                className="btn w-[50px] border border-white/50 !px-0 hover:border-white hover:bg-white/10"
              >
                <Icon size={20} />
              </a>
            ))}
          </span>
        </div>
      </div>
    </Unfold>
  );
};

export default Contact;
