import { ArrowUpRight, Layers, LayoutDashboard, Server, Sparkles, Trophy } from "lucide-react";
import { experience, mailto, services, skills } from "@/data/site";

const icons = { web: Layers, ai: Sparkles, backend: Server, dashboard: LayoutDashboard };

export function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 sm:py-28">
      <div className="shell">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Technical skills</h2>
        <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {skills.map((skill) => (
            <div key={skill.group} className="border-t border-ink pt-4">
              <dt className="font-semibold">{skill.group}</dt>
              {skill.items.map((item) => (
                <dd key={item} className="mt-2.5 text-sm text-muted">
                  {item}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 sm:py-28">
      <div className="shell">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Experience</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <div className="text-sm text-muted">
            <p>{experience.dates}</p>
            <p className="mt-1">{experience.meta}</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">
              {experience.role}, {experience.company}
            </h3>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed">{experience.summary}</p>
            <ul className="mt-6 max-w-2xl divide-y divide-line border-y border-line">
              {experience.points.map((point) => (
                <li key={point} className="py-3.5 text-muted">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex items-start gap-5 rounded-lg bg-tint p-6 sm:items-center sm:p-8">
          <Trophy className="shrink-0 text-accent" size={26} aria-hidden />
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Flipkart GRiD 8.0 semi-finalist</h3>
            <p className="mt-1 text-sm text-muted">
              Flipkart&apos;s national engineering competition, 2026
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="border-t border-line py-20 sm:py-28">
      <div className="shell">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          How I can help you build.
        </h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <article key={service.name} className="flex flex-col bg-card p-6 sm:p-9">
                <Icon size={22} className="text-accent" aria-hidden />
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{service.name}</h3>
                <p className="mt-3 leading-relaxed text-muted">{service.text}</p>
                <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mb-5 mt-6 font-mono text-xs leading-6 text-muted">{service.tech}</p>
                <a
                  href={mailto(`Project enquiry: ${service.name}`)}
                  aria-label={`Discuss a project: ${service.name}`}
                  className="text-link mt-auto self-start text-accent"
                >
                  Discuss a project <ArrowUpRight size={15} aria-hidden />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}