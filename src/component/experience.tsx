import { ExternalLink, MapPin } from "lucide-react";
import { experiences } from "../data";
import { Diya } from "./ornaments";
import { OrnateCard, SectionTitle } from "./frame";

export default function Experience() {
  return (
    <section id="experience" className="py-28">
      <SectionTitle index={3} title="Journey" hindi="अनुभव" meaning="anubhav: what the road has taught" />

      <ol className="relative mx-auto max-w-4xl">
        {/* the thread every lamp hangs on */}
        <span className="absolute bottom-0 left-6 top-0 w-[2px] bg-gradient-to-b from-gold via-kumkum to-transparent md:left-1/2 md:-translate-x-1/2" />

        {experiences.map((exp, i) => {
          const right = i % 2 === 1;
          return (
            <li key={exp.company} className="reveal relative mb-14 pl-20 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
              <span className="absolute left-6 top-2 -translate-x-1/2 md:left-1/2">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-gold bg-paper">
                  <Diya className="h-9 w-9" />
                </span>
              </span>

              <div className={right ? "md:col-start-2" : "md:col-start-1 md:text-right"}>
                <p className="font-serif text-lg italic text-gold">{exp.duration}</p>
              </div>

              <div className={right ? "md:col-start-1 md:row-start-1" : "md:col-start-2"}>
                <OrnateCard className="p-6">
                  <h3 className="font-display text-2xl text-ink">{exp.role}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-soft">
                    {exp.link ? (
                      <a href={exp.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-kumkum hover:underline">
                        {exp.company} <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span className="font-semibold text-kumkum">{exp.company}</span>
                    )}
                    <span className="inline-flex items-center gap-1 text-sm">
                      <MapPin size={13} /> {exp.location}
                    </span>
                  </div>
                  <p className="mt-4 leading-relaxed text-ink-soft">{exp.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-haldi/20 px-2.5 py-0.5 text-sm text-ink">
                        {skill}
                      </span>
                    ))}
                  </div>
                </OrnateCard>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
