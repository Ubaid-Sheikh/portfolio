import Engraving from "@/components/Engraving";
import { certifications, education, languages } from "@/data/portfolio";

/** Education on an engraved card, with certificates and spoken languages beside it. */
const Background = () => (
  <div className="grid gap-x-[clamp(40px,7vw,130px)] gap-y-14 lg:grid-cols-[1.25fr_1fr] lg:items-center">
    <div className="relative overflow-hidden rounded-[14px] bg-white p-3 shadow-[0_40px_80px_-40px_rgb(var(--navy)/0.45)]">
      <div className="relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[6px] border border-bronze/50 p-7 sm:min-h-[420px] sm:p-12">
        <Engraving
          pattern="rosette"
          color="bronze"
          lineWidth={0.5}
          className="absolute -right-[30%] -top-[38%] aspect-square w-[84%] opacity-55"
        />
        <h3 className="display-md relative max-w-[12ch]">{education.degree}</h3>
        <p className="relative mt-5 text-lg font-medium">{education.school}</p>
        <p className="relative text-steel">{education.period}</p>
      </div>
    </div>

    <div className="space-y-10">
      <div>
        <h3 className="display-sm">Certificates</h3>
        <ul className="mt-4">
          {certifications.map((certificate) => (
            <li key={certificate} className="border-t border-navy/15 py-3.5 text-steel">
              {certificate}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="display-sm">Languages</h3>
        <p className="mt-4 border-t border-navy/15 py-3.5 text-steel">{languages.join(", ")}</p>
      </div>
    </div>
  </div>
);

export default Background;
