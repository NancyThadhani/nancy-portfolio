import { ArrowUpRight } from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import { projects, type Project } from "@/data/site";

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
        {items.map((item) => (
          <li key={item} className="border-l border-line pl-4">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const wide = project.size === "wide";
  const slowFirstLoad = project.live?.includes("onrender.com");

  return (
    <article
      id={project.slug}
      className={`rounded-lg border bg-card p-6 transition-colors sm:p-9 ${
        project.flagship ? "border-ink" : "border-line hover:border-accent"
      } ${wide ? "grid gap-9 lg:col-span-2 lg:grid-cols-2 lg:gap-14" : "flex flex-col gap-7"}`}
    >
      <div>
        <p className="text-sm font-medium text-accent">{project.label}</p>
        <h3
          className={`mt-3 text-balance font-semibold tracking-tight ${
            project.flagship ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
          }`}
        >
          {project.name}
        </h3>
        <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
        <p className="mt-5 font-mono text-xs leading-6">{project.stack.join(" / ")}</p>
        {(project.live || project.source) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`View live project: ${project.name}`}
                className="btn btn-dark"
              >
                View Live Project <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
            {project.source && (
              <a
                href={project.source}
                target="_blank"
                rel="noreferrer"
                aria-label={`View source code for ${project.name}`}
                className={`btn ${project.live ? "btn-line" : "btn-dark"}`}
              >
                View Source Code <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </div>
        )}
        {slowFirstLoad && (
          <p className="mt-3 text-xs text-muted">The first load may take up to a minute.</p>
        )}
        {project.features && (
          <div className="mt-9">
            <List title="Features" items={project.features} />
          </div>
        )}
      </div>
      <div className="space-y-8">
        {project.visual && <ProjectVisual type={project.visual} />}
        <List title={project.highlightsTitle} items={project.highlights} />
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="border-t border-line py-20 sm:py-28">
      <div className="shell">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Selected work</h2>
        <p className="mt-4 max-w-xl text-muted">
          What I built, and the engineering decisions behind it.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}