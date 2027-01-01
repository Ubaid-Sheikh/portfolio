import { experience } from "@/data/portfolio";

const Experience = () => (
  <div>
    {experience.map((job) => (
      <article key={job.company} className="grid gap-x-16 gap-y-6 border-t border-pine/25 py-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h3 className="title">{job.company}</h3>
          <p className="mt-2 font-semibold">{job.role}</p>
          <p className="text-moss">{job.period}</p>
        </div>
        <div>
          <p className="lead font-medium">{job.summary}</p>
          <ul className="mt-5 max-w-[66ch] list-disc space-y-2.5 pl-5 text-moss marker:text-jade">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </article>
    ))}
  </div>
);

export default Experience;
