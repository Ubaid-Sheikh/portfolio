import { motion } from "framer-motion";
import { float } from "@/components/motion/float";
import { certifications, education, languages } from "@/data/portfolio";

/** Education, certificates and spoken languages. */
const Background = () => (
  <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
    <motion.div {...float()} className="on-dark dots-light flex min-h-[300px] flex-col justify-end rounded-[24px] bg-teal p-7 text-white sm:p-10">
      <h3 className="display-lg max-w-[11ch] !text-white">{education.degree}</h3>
      <p className="mt-5 text-lg font-semibold">{education.school}</p>
      <p>{education.period}</p>
    </motion.div>
    <motion.div {...float(1)} className="grid gap-5">
      <div className="rounded-[24px] border border-navy/15 bg-white p-7 sm:p-8">
        <h3 className="display-sm">Certificates</h3>
        <ul className="mt-3 space-y-1.5">
          {certifications.map((certificate) => (
            <li key={certificate}>{certificate}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-[24px] border border-navy/15 bg-white p-7 sm:p-8">
        <h3 className="display-sm">Languages</h3>
        <p className="mt-3">{languages.join(", ")}</p>
      </div>
    </motion.div>
  </div>
);

export default Background;
