import { Link } from "react-router-dom";
import { profile } from "@/data/portfolio";
import Engraving from "@/components/Engraving";

const Contact = () => (
  <section id="contact" className="ground-contact relative overflow-hidden">
    <Engraving pattern="tide" className="absolute inset-0 h-full w-full opacity-30" duration={3} />
    <div className="shell section relative">
      <h2 className="display-xl max-w-[13ch]">Tell me what has to keep running</h2>
      <p className="lead mt-8">A few lines about your project are enough to start. I'll reply by email.</p>
      <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-5">
        <Link to="/contact" className="btn btn-gold">
          Write to me
        </Link>
        <a href={`mailto:${profile.email}`} className="underlined inline-flex min-h-[44px] items-center break-all text-lg hover:text-gold">
          {profile.email}
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
