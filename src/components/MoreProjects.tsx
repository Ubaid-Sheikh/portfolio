import { motion } from "framer-motion";
import { float } from "@/components/motion/float";
import { moreProjects } from "@/data/portfolio";

const MoreProjects = () => (
  <motion.div {...float()} className="mt-16 lg:mt-24">
    <h2 className="display-md">Also worked on, at RTechnologies</h2>
    <div className="mt-7 grid border-t-2 border-teal-ink md:grid-cols-3">
      {moreProjects.map((project) => (
        <article key={project.title} className="border-b border-line py-7 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
          <h3 className="display-sm">{project.title}</h3>
          <p className="mt-2 max-w-[36ch]">{project.description}</p>
        </article>
      ))}
    </div>
  </motion.div>
);

export default MoreProjects;
