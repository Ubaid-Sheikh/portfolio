import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/portfolio";
import { copyEmail } from "@/lib/copyEmail";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <section id="contact" data-cursor="You" className="on-dark dots-light bg-teal text-white">
      <div className="shell section">
        <h2 className="display-xl max-w-[9ch] !text-white">Let's build it together</h2>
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
        </div>
      </div>
    </section>
  );
};

export default Contact;
