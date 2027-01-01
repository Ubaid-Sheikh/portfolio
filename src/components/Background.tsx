import { certifications, education, languages } from "@/data/portfolio";

/** Education, certificates and spoken languages. */
const Background = () => (
  <div className="grid gap-x-16 gap-y-10 border-t border-pine/25 pt-10 md:grid-cols-3">
    <div>
      <h3 className="text-lg font-bold">Education</h3>
      <p className="mt-2 font-medium">{education.degree}</p>
      <p className="text-moss">{education.school}</p>
      <p className="text-moss">{education.period}</p>
    </div>
    <div>
      <h3 className="text-lg font-bold">Certificates</h3>
      <ul className="mt-2 space-y-1 text-moss">
        {certifications.map((certificate) => (
          <li key={certificate}>{certificate}</li>
        ))}
      </ul>
    </div>
    <div>
      <h3 className="text-lg font-bold">Languages</h3>
      <p className="mt-2 text-moss">{languages.join(", ")}</p>
    </div>
  </div>
);

export default Background;
