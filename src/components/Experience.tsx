import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { float } from "@/components/motion/float";
import { experience } from "@/data/portfolio";

/** Jobs along a line that fills in as you read down. */
const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <div ref={ref} className="relative pl-8 sm:pl-12 lg:pl-0">
      <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-3 w-0.5 bg-line lg:left-[36%]" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: still ? 1 : progress }}
        className="absolute bottom-0 left-[5px] top-3 w-0.5 origin-top bg-teal-ink lg:left-[36%]"
      />
      {experience.map((job) => (
        <article key={job.company} className="relative grid gap-y-5 pb-20 last:pb-0 lg:grid-cols-[36%_1fr]">
          <span
            aria-hidden="true"
            className="absolute -left-8 top-3 h-3 w-3 rounded-full bg-teal-ink ring-4 ring-paper sm:-left-12 lg:left-[36%] lg:-translate-x-[5px]"
          />
          <div className="lg:sticky lg:top-10 lg:self-start lg:pr-12">
            <h3 className="display-md">{job.company}</h3>
            <p className="mt-1.5 text-lg font-semibold text-teal-ink">{job.role}</p>
            <p className="text-slate">{job.period}</p>
          </div>
          <motion.div {...float()} className="lg:pl-16">
            <p className="display-sm max-w-[44ch] text-ink">{job.summary}</p>
            <ul className="mt-6 max-w-[66ch] list-disc space-y-3 pl-5 marker:text-teal-ink">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </motion.div>
        </article>
      ))}
    </div>
  );
};

export default Experience;
