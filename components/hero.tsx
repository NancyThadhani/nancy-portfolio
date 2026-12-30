import { ArrowDown, ArrowUpRight } from "lucide-react";
import { facts, mailto, site } from "@/data/site";

export function Hero() {
  return (
    <section className="shell pb-16 pt-16 sm:pt-24">
      <div className="rise">
        <p className="font-mono text-xs text-accent">
          COMPUTER SCIENCE STUDENT · BUILDER · DEVELOPER
        </p>
        <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.03] tracking-tighter sm:text-7xl">
          Building software that solves real problems.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
          I&apos;m Nancy, a full-stack developer exploring the intersection of backend
          engineering, AI and product development.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#work" className="btn btn-dark">
            View My Work <ArrowDown size={16} aria-hidden />
          </a>
          <a href="#contact" className="btn btn-line">
            Let&apos;s Work Together
          </a>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6">
          <a className="text-link" href={site.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} aria-hidden />
          </a>
          <a className="text-link" href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={14} aria-hidden />
          </a>
          <a className="text-link" href={mailto("Hello Nancy")}>
            Email <ArrowUpRight size={14} aria-hidden />
          </a>
          {site.resume && (
            <a className="text-link" href={site.resume} download>
              Resume <ArrowDown size={14} aria-hidden />
            </a>
          )}
        </div>
        <p className="mt-6 flex items-center gap-3 text-sm text-muted">
          <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden />
          Open to freelance projects and software engineering opportunities.
        </p>
      </div>

      <div className="mt-16 grid gap-10 border-t border-line pt-10 lg:grid-cols-[1.4fr_1fr]">
        <p className="max-w-2xl text-lg leading-relaxed">{site.intro}</p>
        <dl className="space-y-4">
          {facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-[6rem_1fr] gap-4 text-sm">
              <dt className="text-muted">{fact.label}</dt>
              <dd className="font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}