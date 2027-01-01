import { Link } from "react-router-dom";
import { profile } from "@/data/portfolio";
import Heading from "@/components/Heading";

const Contact = () => (
  <section id="contact" className="section sweep-contact">
    <div className="shell">
      <Heading wide="Let's build" narrow="something together" className="heading-hero" />
      <p className="lead mt-7 text-frost">
        Tell me what you're making and where you're stuck. I'll reply by email.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
        <Link to="/contact" className="btn btn-signal">
          Write to me
        </Link>
        <a href={`mailto:${profile.email}`} className="underlined break-all text-lg font-medium hover:text-link">
          {profile.email}
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
