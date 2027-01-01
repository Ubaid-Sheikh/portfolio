import { experience } from "@/data/portfolio";

const Experience = () => (
  <div>
    {experience.map((job) => (
      <article
        key={job.company}
        className="grid gap-x-[clamp(40px,7vw,130px)] gap-y-8 border-t border-bronze/45 py-14 lg:grid-cols-[1fr_1.25fr] lg:py-20"
      >
        <div>
          <h3 className="display-lg">{job.company}</h3>
          <p className="mt-5 text-lg font-semibold">{job.role}</p>
          <p className="text-steel">{job.period}</p>
        </div>
        <div>
          <p className="display-sm">{job.summary}</p>
          <ul className="mt-8 max-w-[64ch]">
            {job.points.map((point) => (
              <li key={point} className="border-t border-navy/15 py-3.5 text-steel">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </article>
    ))}
  </div>
);

export default Experience;
